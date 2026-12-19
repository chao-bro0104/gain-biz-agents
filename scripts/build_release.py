#!/usr/bin/env python3
"""Deterministic release builder for gain-biz-agents.

Builds:
  1. dist/超哥AI企业服务-8个经营智能体-离线单文件版.html (100% zero-external-CDN offline bundle)
  2. ../分享版/超哥AI企业服务-8个经营智能体.html (verified copy of the offline single-file build)
  3. dist/超哥AI企业服务-8个经营智能体-离线版.zip
  4. dist/GAIN-企业经营Skill套件.zip
"""
from __future__ import annotations

import base64
import json
import mimetypes
import os
import posixpath
import re
import shutil
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT / "dist"
SHARE_OUT = ROOT.parent / "分享版" / "超哥AI企业服务-8个经营智能体.html"
OFFLINE_HTML_NAME = "超哥AI企业服务-8个经营智能体-离线单文件版.html"
OFFLINE_ZIP_NAME = "超哥AI企业服务-8个经营智能体-离线版.zip"
SKILLS_ZIP_NAME = "GAIN-企业经营Skill套件.zip"

PAGES = [
    "index.html",
    "agents/agent-01-laoke/index.html",
    "agents/agent-02-maoli/index.html",
    "agents/agent-03-mendian/index.html",
    "agents/agent-04-hetong/index.html",
    "agents/agent-05-touliu-xiaoguan/index.html",
    "agents/agent-06-yingshou/index.html",
    "agents/agent-07-channeng/index.html",
    "agents/agent-08-xiaoshou/index.html",
    "tools/01_3分钟现场诊断仪.html",
    "tools/05_盈利红线与现金谷底双模滑杆器.html",
    "tools/06_5样数据原料与人肉炸弹自检卡.html",
]

PAGE_INDEX = {p: i for i, p in enumerate(PAGES)}
FIXED_ZIP_TIME = (2026, 12, 18, 0, 0, 0)


def resolve_rel(from_page: str, rel_path: str) -> str:
    base_dir = posixpath.dirname(from_page)
    joined = posixpath.normpath(posixpath.join(base_dir, rel_path))
    return joined.lstrip("./")


def rewrite_page_url(from_page: str, raw_url: str) -> str:
    if not raw_url or raw_url.startswith(("http://", "https://", "data:", "mailto:", "tel:", "javascript:", "#")):
        return raw_url
    hash_part = ""
    url_no_hash = raw_url
    if "#" in raw_url:
        url_no_hash, h = raw_url.split("#", 1)
        hash_part = "#" + h
    query_part = ""
    path_part = url_no_hash
    if "?" in url_no_hash:
        path_part, query_part = url_no_hash.split("?", 1)
    if not path_part:
        return raw_url
    resolved = resolve_rel(from_page, path_part)
    if resolved in PAGE_INDEX:
        idx = PAGE_INDEX[resolved]
        if query_part:
            return f"?screen={idx}&{query_part}{hash_part}"
        return f"?screen={idx}{hash_part}"
    return raw_url


def build_offline_bundle() -> Path:
    DIST_DIR.mkdir(parents=True, exist_ok=True)
    drawer_js_path = ROOT / "assets" / "enterprise-drawer.js"
    drawer_js = drawer_js_path.read_text(encoding="utf-8")

    # Deduplicated local image data-URI table (keyed by content sha/bytes)
    image_data_uris: list[str] = []
    image_map: dict[bytes, int] = {}

    def register_image(abs_path: Path) -> str:
        raw = abs_path.read_bytes()
        if raw not in image_map:
            mime, _ = mimetypes.guess_type(abs_path.name)
            mime = mime or "image/png"
            b64 = base64.b64encode(raw).decode("ascii")
            image_map[raw] = len(image_data_uris)
            image_data_uris.append(f"data:{mime};base64,{b64}")
        return f"__INLINE_IMAGE_{image_map[raw]}__"

    bundled_pages: list[str] = []

    for rel_page in PAGES:
        abs_page = ROOT / rel_page
        html = abs_page.read_text(encoding="utf-8")

        # 1. Replace local enterprise-drawer.js script tag with shared inline placeholder
        html = re.sub(
            r'<script\s+src=["\'](?:\.\./)*assets/enterprise-drawer\.js["\']\s*></script>',
            "<script>__INLINE_DRAWER_JS__</script>",
            html,
        )

        # 2. Replace local image paths in HTML attributes and JS string literals
        def repl_img_literal(m: re.Match) -> str:
            quote, path = m.group(1), m.group(2)
            resolved = resolve_rel(rel_page, path)
            cand = ROOT / resolved
            if cand.is_file():
                token = register_image(cand)
                return f"{quote}{token}{quote}"
            return m.group(0)

        html = re.sub(
            r'(["\'])((?:\./|\.\./)*(?:assets/[^"\']+?\.(?:png|jpe?g|webp|svg)|wechat_qr\.png))\1',
            repl_img_literal,
            html,
        )

        # 3. Rewrite href="..." / href='...' pointing to internal HTML pages
        def repl_href(m: re.Match) -> str:
            prefix, quote, target = m.group(1), m.group(2), m.group(3)
            new_target = rewrite_page_url(rel_page, target)
            return f"{prefix}{quote}{new_target}{quote}"

        html = re.sub(r'(href=)(["\'])([^"\']+)\2', repl_href, html)

        # 4. Rewrite JS string literals referencing agents/*.html, tools/*.html, or index.html#consult
        def repl_js_html_ref(m: re.Match) -> str:
            quote, target = m.group(1), m.group(2)
            new_target = rewrite_page_url(rel_page, target)
            return f"{quote}{new_target}{quote}"

        html = re.sub(
            r'(["\'])((?:\./|\.\./)*(?:agents/[^"\']+?\.html|tools/[^"\']+?\.html|index\.html)(?:\?[^"\']*)?(?:#[^"\']*)?)\1',
            repl_js_html_ref,
            html,
        )

        # Verify no external http(s) script/stylesheet/img remains
        ext_asset = re.findall(
            r'<(?:script|link|img)\b[^>]*(?:src|href)=["\']https?://[^"\']+["\']',
            html,
            flags=re.IGNORECASE,
        )
        if ext_asset:
            raise RuntimeError(f"External CDN/asset found in {rel_page}: {ext_asset[:3]}")

        bundled_pages.append(html)

    # Escape </script> and '<' safely via json.dumps + unicode escape for '<'
    pages_json = json.dumps(bundled_pages, ensure_ascii=False).replace("<", "\\u003c")
    images_json = json.dumps(image_data_uris, ensure_ascii=False)
    drawer_json = json.dumps(drawer_js, ensure_ascii=False).replace("<", "\\u003c")

    shell_html = f"""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>超哥 AI 企业服务 · 8 个经营智能体（离线单文件版）</title>
</head><body>
<div style="max-width:35em;margin:16vh auto;padding:20px;font:16px/1.7 -apple-system,'PingFang SC',sans-serif;color:#292621">
<h2>超哥 AI 企业服务</h2><p>正在打开 8 个经营智能体…</p>
<p>若停在此页，请先保存文件到本地，再用电脑上的 Chrome、Edge 或 Safari 打开。聊天软件的文件预览可能无法运行交互。</p></div>
<script>
(()=>{{
 const pages={pages_json};
 const images={images_json};
 const drawerJs={drawer_json};
 const key=Number(new URLSearchParams(location.search).get("screen")||0);
 const screen=Number.isInteger(key)&&key>=0&&key<pages.length?key:0;
 const content=pages[screen]
   .replace(/__INLINE_IMAGE_(\\d+)__/g,(_,idx)=>images[idx])
   .replace(/__INLINE_DRAWER_JS__/g,()=>drawerJs);
 window.addEventListener('DOMContentLoaded',()=>{{
   document.open();document.write(content);document.close();
 }},{{once:true}});
}})();
</script></body></html>
"""

    out_html = DIST_DIR / OFFLINE_HTML_NAME
    out_html.write_text(shell_html, encoding="utf-8")

    # Sync verified build to ../分享版/超哥AI企业服务-8个经营智能体.html
    SHARE_OUT.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(out_html, SHARE_OUT)

    return out_html


def write_deterministic_zip(zip_path: Path, entries: list[tuple[str, Path]]) -> None:
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for arcname, src in sorted(entries, key=lambda x: x[0]):
            zi = zipfile.ZipInfo(arcname, date_time=FIXED_ZIP_TIME)
            zi.compress_type = zipfile.ZIP_DEFLATED
            zi.external_attr = 0o644 << 16
            zf.writestr(zi, src.read_bytes())


def build_zips(offline_html: Path) -> tuple[Path, Path]:
    offline_zip = DIST_DIR / OFFLINE_ZIP_NAME
    write_deterministic_zip(offline_zip, [(OFFLINE_HTML_NAME, offline_html)])

    skills_root = ROOT / "skills"
    skill_entries: list[tuple[str, Path]] = []
    for p in sorted(skills_root.rglob("*")):
        if p.is_file() and p.name != ".DS_Store":
            arc = "GAIN-企业经营Skill套件/" + p.relative_to(skills_root).as_posix()
            skill_entries.append((arc, p))
    skills_zip = DIST_DIR / SKILLS_ZIP_NAME
    write_deterministic_zip(skills_zip, skill_entries)
    return offline_zip, skills_zip


def main() -> int:
    offline_html = build_offline_bundle()
    offline_zip, skills_zip = build_zips(offline_html)
    print(f"[OK] Offline HTML : {offline_html} ({offline_html.stat().st_size / 1024 / 1024:.2f} MB)")
    print(f"[OK] Share Copy   : {SHARE_OUT} ({SHARE_OUT.stat().st_size / 1024 / 1024:.2f} MB)")
    print(f"[OK] Offline ZIP  : {offline_zip} ({offline_zip.stat().st_size / 1024:.1f} KB)")
    print(f"[OK] Skills ZIP   : {skills_zip} ({skills_zip.stat().st_size / 1024:.1f} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
