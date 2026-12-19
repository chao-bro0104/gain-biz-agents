#!/usr/bin/env python3
"""Automated privacy, voice-hygiene, link, CDN, and golden-cutoff auditor for gain-biz-agents.

Sensitive personal/client/private-handle blocklists are stored exclusively as
irreversible salted SHA-256 digests (length-indexed) so this public script
never contains any reversible name, client name, or private handle.
"""
from __future__ import annotations

import hashlib
import posixpath
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

DIGEST_SALT = "gain-biz-agents-audit-v2:"

# Length-indexed salted SHA-256 prefixes (24 hex chars) for zero-leak public auditing.
REAL_NAME_DIGESTS: dict[int, frozenset[str]] = {
    2: frozenset({"873f2054c65bf822fd52705a"}),
    3: frozenset({"717cd602b55da815f4afdf3a"}),
    6: frozenset({"da3828200d3725c4cb363ac3"}),
    10: frozenset({"c63c777e0e543af771c73ddf"}),
    11: frozenset({"5f77e446b8260df9d5949171"}),
}

PRIVATE_ENTITY_DIGESTS: dict[int, frozenset[str]] = {
    2: frozenset({
        "0235cd4c1108511432557712",
        "146de784f23c3efc5a4eb8c9",
        "1c6f8033ee14567caa89841b",
        "35fc6a263252b1eb4fde3556",
        "4a6478ad363cd3443dba3573",
        "516b345b8c5e865951f0681f",
        "8402ad3a04fa6a1efe0bf12c",
        "859c4f140b1616f56ce29586",
        "a9d2d4ca234744c542e5929b",
        "f30256fcd9b6023bd6305ad9",
    }),
    3: frozenset({"8104dcb6134fb6c772af9b0b"}),
    4: frozenset({"d5124ad0cd4bf69f7684ea3a"}),
    7: frozenset({"17b6fd747e9f1f4c2d210303"}),
    8: frozenset({"b153cd619fbde43b75e5d615"}),
}

TIER_A_WORDS = [
    "抓手", "闭环", "全面赋能", "赋能", "综上所述", "总而言之", "值得注意的是",
    "不难发现", "这意味着", "不可否认", "在这个时代背景下", "随着技术的不断进步",
    "让我们来看看", "底层逻辑深度重构", "新店铁轨", "八维采数", "双视角",
    "伪高优店", "人在回路", "太特么", "这尼玛", "不是哥们", "愚钝如我",
    "家人们", "宝子们", "狠狠共鸣", "震惊", "炸裂", "99%的人都不知道",
    "必回本", "十倍百倍", "稳赚不赔", "不看后悔", "！！！",
]

SECRET_PATTERNS = [
    r"sk-[A-Za-z0-9]{16,}",
]

SKILL_FORBIDDEN_PRICES = [
    r"¥\s*2,?680", r"¥\s*3,?980", r"¥\s*4,?980", r"¥\s*5,?980",
]

SCAN_EXTS = {".html", ".md", ".txt", ".csv", ".js", ".css", ".json", ".py"}

ALL_LENGTHS = sorted(set(REAL_NAME_DIGESTS) | set(PRIVATE_ENTITY_DIGESTS))
_NGRAM_CLASS_CACHE: dict[str, str | None] = {}
_DATA_URI_RE = re.compile(r"data:image/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+")
_WS_RE = re.compile(r"\s+")


def _digest(token: str) -> str:
    return hashlib.sha256((DIGEST_SALT + token).encode("utf-8")).hexdigest()[:24]


def _classify_ngram(gram: str) -> str | None:
    if gram in _NGRAM_CLASS_CACHE:
        return _NGRAM_CLASS_CACHE[gram]
    d = _digest(gram)
    ln = len(gram)
    hit: str | None = None
    if d in REAL_NAME_DIGESTS.get(ln, ()):
        hit = f"REAL_NAME:{d[:10]}"
    elif d in PRIVATE_ENTITY_DIGESTS.get(ln, ()):
        hit = f"CLIENT/PRIVATE:{d[:10]}"
    _NGRAM_CLASS_CACHE[gram] = hit
    return hit


def scan_digests(text: str, rel: str, errors: list[str]) -> None:
    stripped = _DATA_URI_RE.sub(" ", text)
    norm = _WS_RE.sub(" ", stripped).lower()
    seen_hits: set[str] = set()
    n = len(norm)
    for ln in ALL_LENGTHS:
        if n < ln:
            continue
        unique_grams = {norm[i : i + ln] for i in range(n - ln + 1)}
        for gram in unique_grams:
            hit = _classify_ngram(gram)
            if hit and hit not in seen_hits:
                seen_hits.add(hit)
                kind, sig = hit.split(":", 1)
                errors.append(f"[{kind}] {rel} matched redacted digest {sig} (len={ln})")


def scan_text_file(fp: Path, rel: str, errors: list[str]) -> None:
    text = fp.read_text(encoding="utf-8", errors="ignore")
    is_self = rel == "scripts/audit_sanitize.py"

    # Digest scan runs on EVERY file (including audit_sanitize.py itself!)
    scan_digests(text, rel, errors)

    if not is_self:
        for w in TIER_A_WORDS:
            if w in text:
                errors.append(f"[TIER_A] {rel} contains forbidden word '{w}'")
        for pat in SECRET_PATTERNS:
            if re.search(pat, text):
                errors.append(f"[SECRET] {rel} matched /{pat}/")

    # Skills golden-cutoff check: zero course pricing inside skills/
    if rel.startswith("skills/") and rel.endswith(".md"):
        for pat in SKILL_FORBIDDEN_PRICES:
            if re.search(pat, text):
                errors.append(f"[SKILL_PRICE] {rel} contains forbidden price /{pat}/")

    # Zero external CDN check on all HTML files
    if fp.suffix == ".html":
        ext_assets = re.findall(
            r'<(?:script|link|img)\b[^>]*(?:src|href)=["\']https?://[^"\']+["\']',
            text,
            flags=re.IGNORECASE,
        )
        if ext_assets:
            errors.append(f"[EXTERNAL_CDN] {rel}: {ext_assets[:3]}")

    # Broken local ref check for Markdown and HTML (excluding bundled dist HTML)
    if not rel.startswith("dist/") and fp.suffix in {".md", ".html"}:
        check_local_refs(fp, rel, text, errors)


def check_local_refs(fp: Path, rel: str, text: str, errors: list[str]) -> None:
    base_dir = posixpath.dirname(rel)
    candidates: list[str] = []

    if fp.suffix == ".md":
        for m in re.finditer(r"!?\[[^\]]*\]\(([^)\s]+)\)", text):
            candidates.append(m.group(1))
        for m in re.finditer(r'(?:src|href)=["\']([^"\']+)["\']', text):
            candidates.append(m.group(1))
    else:
        for m in re.finditer(r'(?:src|href)=["\']([^"\']+)["\']', text):
            candidates.append(m.group(1))

    for raw in candidates:
        if not raw or raw.startswith(("http://", "https://", "data:", "mailto:", "tel:", "javascript:", "#", "${", "?")):
            continue
        if raw.startswith("file://"):
            errors.append(f"[LOCAL_ABS_LINK] {rel} contains file:// link '{raw}'")
            continue
        path_only = raw.split("#", 1)[0].split("?", 1)[0]
        if not path_only or "{" in path_only or "}" in path_only or path_only.startswith("`") or path_only == "...":
            continue
        if rel.startswith("skills/") and path_only in {"preview.html", "01_老板10秒AI经营决策蓝图.html"}:
            continue
        resolved = posixpath.normpath(posixpath.join(base_dir, path_only))
        if resolved.startswith(".."):
            if rel == "PUBLISH_GUIDE.md" and "分享版" in resolved:
                continue
            errors.append(f"[BROKEN_REF_ESCAPE] {rel} -> '{raw}' resolves outside repo ({resolved})")
            continue
        if not (ROOT / resolved).exists():
            errors.append(f"[BROKEN_REF] {rel} -> '{raw}' (missing {resolved})")


def check_git_identity(errors: list[str]) -> None:
    if not (ROOT / ".git").exists():
        return
    res = subprocess.run(
        ["git", "-C", str(ROOT), "log", "--all", "--format=%an <%ae> %cn <%ce> %s"],
        capture_output=True,
        text=True,
    )
    if res.returncode == 0 and res.stdout.strip():
        scan_digests(res.stdout, "git:log", errors)


def main() -> int:
    errors: list[str] = []
    scanned = 0
    for p in sorted(ROOT.rglob("*")):
        if ".git" in p.parts or "__pycache__" in p.parts:
            continue
        if not p.is_file() or p.suffix not in SCAN_EXTS:
            continue
        rel = p.relative_to(ROOT).as_posix()
        scan_text_file(p, rel, errors)
        scanned += 1

    share_copy = ROOT.parent / "分享版" / "超哥AI企业服务-8个经营智能体.html"
    if share_copy.is_file():
        scan_text_file(share_copy, "dist/分享版_copy.html", errors)
        scanned += 1

    check_git_identity(errors)

    if errors:
        print(f"[FAIL] Audited {scanned} files, found {len(errors)} issue(s):")
        for e in errors:
            print("  -", e)
        return 1
    print(f"[PASS] Audited {scanned} files: ZERO real names, ZERO client names, ZERO Tier-A words, ZERO secrets, ZERO broken local links, ZERO external CDNs.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
