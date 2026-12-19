#!/usr/bin/env python3
"""Capture crisp README/Release screenshots and run full multi-file + offline single-file browser smoke tests."""
from __future__ import annotations

import functools
import http.server
import os
import socketserver
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOT_DIR = ROOT / "docs" / "screenshots"
OFFLINE_HTML = ROOT / "dist" / "超哥AI企业服务-8个经营智能体-离线单文件版.html"
CHROME_MAC = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def launch_browser(pw):
    kwargs = {"headless": True}
    if Path(CHROME_MAC).exists():
        kwargs["executable_path"] = CHROME_MAC
    return pw.chromium.launch(**kwargs)


def assert_images_loaded(page, label: str):
    broken = page.evaluate("""async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        for (const img of imgs) {
            if (img.loading === 'lazy') img.loading = 'eager';
        }
        await Promise.all(imgs.map(img => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            return new Promise(res => {
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
                setTimeout(res, 1500);
            });
        }));
        return imgs.filter(img => {
            const st = getComputedStyle(img);
            if (st.display === 'none' || st.visibility === 'hidden') return false;
            return !img.complete || img.naturalWidth === 0;
        }).map(img => img.getAttribute('src'));
    }""")
    if broken:
        raise AssertionError(f"[{label}] Broken images: {broken}")


def main() -> int:
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    httpd, port = start_server(ROOT)
    base_url = f"http://127.0.0.1:{port}"

    try:
        with sync_playwright() as pw:
            browser = launch_browser(pw)
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
            page = ctx.new_page()

            # 1. Generate crisp docs/screenshots/logo.png from the brand SVG
            logo_page = ctx.new_page()
            logo_page.set_viewport_size({"width": 256, "height": 256})
            logo_page.set_content("""<!doctype html><html><body style="margin:0;background:transparent;display:flex;align-items:center;justify-content:center;width:256px;height:256px">
            <svg width="240" height="240" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="34" height="34" rx="9" fill="#b84821"/>
              <path d="M8 25V19L14 16V25ZM16 25V13L22 10V25ZM24 25V8L28 6V25Z" fill="#fff9eb"/>
            </svg></body></html>""")
            logo_page.screenshot(path=str(SHOT_DIR / "logo.png"), omit_background=True)
            logo_page.close()
            print("[OK] Captured docs/screenshots/logo.png")

            # 2. Multi-file portal checks + screenshots 01, 02, 04
            errors = []
            page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
            page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)

            page.goto(f"{base_url}/index.html", wait_until="networkidle")
            page.wait_for_timeout(400)
            assert_images_loaded(page, "portal")

            # Screenshot 01: Portal Hero
            page.screenshot(path=str(SHOT_DIR / "01-portal-home.png"), full_page=False)
            print("[OK] Captured docs/screenshots/01-portal-home.png")

            # Smoke test hero interactive choices & slider
            page.click('[data-idx="1"]')
            page.wait_for_timeout(150)
            metric_before = page.text_content("#metric")
            page.evaluate("""() => {
                const el = document.getElementById('lever');
                el.value = '40';
                el.dispatchEvent(new Event('input', { bubbles: true }));
            }""")
            metric_after = page.text_content("#metric")
            assert metric_before != metric_after, f"Hero slider did not update metric ({metric_before} == {metric_after})"
            # Reset back to first choice for clean layout
            page.click('[data-idx="0"]')
            page.wait_for_timeout(150)

            # Screenshot 02: Eight Agents section (full 3-group showcase)
            page.set_viewport_size({"width": 1440, "height": 1120})
            page.locator("#agents").scroll_into_view_if_needed()
            page.wait_for_timeout(300)
            page.screenshot(path=str(SHOT_DIR / "02-eight-agents.png"), full_page=False)
            page.set_viewport_size({"width": 1440, "height": 900})
            print("[OK] Captured docs/screenshots/02-eight-agents.png")

            # Smoke test 02.5 Enterprise Showcase Drawer + Screenshot 04
            page.locator("#enterprise").scroll_into_view_if_needed()
            page.wait_for_timeout(250)
            assert page.locator("#enterpriseCards .cged-card").count() == 4, "Expected 4 enterprise showcase cards"
            page.click('[data-open-room="room-02"]')
            page.wait_for_timeout(400)
            assert page.locator("#cg-enterprise-drawer.is-open").count() == 1, "Enterprise drawer failed to open"
            page.screenshot(path=str(SHOT_DIR / "04-enterprise-drawer.png"), full_page=False)
            print("[OK] Captured docs/screenshots/04-enterprise-drawer.png")

            # Switch tabs inside drawer & click CTA -> verify #consult codeword + memo populated
            page.click('.cged-tab[data-room="room-04"]')
            page.wait_for_timeout(150)
            page.click('.cged-foot-cta')
            page.wait_for_timeout(300)
            assert page.locator("#cg-enterprise-drawer.is-open").count() == 0, "Drawer did not close on CTA click"
            memo_val = page.input_value("#memo")
            assert "【暗号：企业落地】" in memo_val, f"Drawer CTA did not set codeword in memo: {memo_val}"

            # Test 3 codewords toggle + PII masking check (company + phone + ID + email)
            page.click('#cwPills [data-codeword="广州小班"]')
            page.wait_for_timeout(150)
            assert "【暗号：广州小班】" in page.input_value("#memo"), "广州小班 codeword toggle failed"
            page.fill("#memo", "【暗号：体检复核】我是广州测试贸易有限公司老板，手机13812345678，邮箱boss@test.cn，证件440101199001011234，想核对一下毛利表。")
            page.click("#copy")
            page.wait_for_timeout(150)
            masked_val = page.input_value("#memo")
            assert "〔企业已隐去〕" in masked_val and "广州测试贸易有限公司" not in masked_val, f"Company PII masking failed: {masked_val}"
            assert "〔手机号已隐去〕" in masked_val and "13812345678" not in masked_val, f"Phone PII masking failed: {masked_val}"
            assert "〔邮箱已隐去〕" in masked_val and "boss@test.cn" not in masked_val, f"Email PII masking failed: {masked_val}"
            assert "〔证件号已隐去〕" in masked_val and "440101199001011234" not in masked_val, f"ID PII masking failed: {masked_val}"
            print("[OK] Portal interactive + drawer + 3-codeword + full PII masking smoke tests passed")

            # Mobile 390px drawer preview-label non-collision check
            m390 = browser.new_context(viewport={"width": 390, "height": 844})
            mp = m390.new_page()
            mp.goto(f"{base_url}/index.html", wait_until="networkidle")
            mp.click('[data-open-room="room-02"]')
            mp.wait_for_timeout(250)
            tag_h = mp.evaluate("""() => {
                const sp = document.querySelector('.cged-preview-label > span:last-child');
                return sp ? sp.getBoundingClientRect().height : 999;
            }""")
            assert tag_h < 28, f"GAIN I -> N badge wrapped onto 2 lines at 390px (height={tag_h})"
            m390.close()
            print(f"[OK] Mobile 390px drawer preview-label single-line check passed (height={tag_h:.1f}px)")

            # Strict 320x568 zero horizontal overflow regression across all 12 pages
            m320 = browser.new_context(viewport={"width": 320, "height": 568})
            p320 = m320.new_page()
            all_12 = [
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
            for relp in all_12:
                p320.goto(f"{base_url}/{relp}", wait_until="networkidle")
                p320.wait_for_timeout(180)
                sw, cw = p320.evaluate("() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]")
                assert sw <= cw, f"Horizontal overflow at 320px on {relp}: scrollWidth={sw} > clientWidth={cw}"
            m320.close()
            print("[OK] All 12 pages passed strict 320x568 zero horizontal overflow check")

            # 3. Capture Screenshot 03: Agent 02 (agent-08-xiaoshou) 10-point sales dialogue review
            page.goto(f"{base_url}/agents/agent-08-xiaoshou/index.html?mode=coach", wait_until="networkidle")
            page.wait_for_timeout(500)
            page.screenshot(path=str(SHOT_DIR / "03-sales-review.png"), full_page=False)
            print("[OK] Captured docs/screenshots/03-sales-review.png")

            # 4. Smoke test all 8 agents + 3 tools in multi-file mode
            agent_paths = [
                "agents/agent-01-laoke/index.html",
                "agents/agent-02-maoli/index.html",
                "agents/agent-03-mendian/index.html",
                "agents/agent-04-hetong/index.html",
                "agents/agent-05-touliu-xiaoguan/index.html",
                "agents/agent-06-yingshou/index.html",
                "agents/agent-07-channeng/index.html",
                "agents/agent-08-xiaoshou/index.html",
            ]
            for ap in agent_paths:
                page.goto(f"{base_url}/{ap}", wait_until="networkidle")
                page.wait_for_timeout(250)
                assert_images_loaded(page, ap)
                assert page.locator(".cged-nav-btn").count() == 1, f"Missing enterprise nav button on {ap}"
                assert page.locator("#cg-anomaly-bar").count() == 1, f"Missing anomaly bar on {ap}"
                # Open drawer on each agent and close via Esc
                page.click(".cged-nav-btn")
                page.wait_for_timeout(200)
                assert page.locator("#cg-enterprise-drawer.is-open").count() == 1, f"Drawer failed to open on {ap}"
                page.keyboard.press("Escape")
                page.wait_for_timeout(150)
                # Test anomaly summary toggle
                page.click("#cg-anomaly-copy-toggle")
                page.wait_for_timeout(120)
                sum_val = page.input_value("#cg-anomaly-memo")
                assert "【暗号：体检复核】" in sum_val, f"Anomaly summary missing codeword on {ap}"
            print("[OK] All 8 agents multi-file smoke tests passed")

            tool_paths = [
                "tools/01_3分钟现场诊断仪.html",
                "tools/05_盈利红线与现金谷底双模滑杆器.html",
                "tools/06_5样数据原料与人肉炸弹自检卡.html",
            ]
            for tp in tool_paths:
                page.goto(f"{base_url}/{tp}", wait_until="networkidle")
                page.wait_for_timeout(200)
                assert_images_loaded(page, tp)
            print("[OK] All 3 tools multi-file smoke tests passed")

            if errors:
                raise AssertionError(f"Console/Page errors in multi-file mode: {errors}")

            # 5. Offline single-file bundle smoke test (strictly blocking all HTTP/HTTPS requests!)
            if OFFLINE_HTML.exists():
                off_ctx = browser.new_context(viewport={"width": 1280, "height": 800})
                off_page = off_ctx.new_page()
                off_errors = []
                blocked_reqs = []

                def block_network(route):
                    url = route.request.url
                    if url.startswith(("http://", "https://")):
                        blocked_reqs.append(url)
                        route.abort()
                    else:
                        route.continue_()

                off_page.route("**/*", block_network)
                off_page.on("pageerror", lambda e: off_errors.append(f"offline pageerror: {e}"))
                off_page.on("console", lambda m: off_errors.append(f"offline console.{m.type}: {m.text}") if m.type == "error" else None)

                file_url = OFFLINE_HTML.resolve().as_uri()
                for screen_idx in range(12):
                    off_page.goto(f"{file_url}?screen={screen_idx}", wait_until="load")
                    off_page.wait_for_timeout(300)
                    title = off_page.title()
                    assert title and "正在打开" not in off_page.inner_text("body")[:60], f"Screen {screen_idx} failed to render"
                    assert_images_loaded(off_page, f"offline screen={screen_idx}")
                    if screen_idx == 0:
                        assert off_page.locator("#enterpriseCards .cged-card").count() == 4, "Offline portal missing enterprise cards"
                        off_page.click('[data-open-room="room-01"]')
                        off_page.wait_for_timeout(200)
                        assert off_page.locator("#cg-enterprise-drawer.is-open").count() == 1, "Offline portal drawer failed"
                        off_page.keyboard.press("Escape")
                    elif 1 <= screen_idx <= 8:
                        assert off_page.locator(".cged-nav-btn").count() == 1, f"Offline agent screen={screen_idx} missing enterprise button"
                        assert off_page.locator("#cg-anomaly-bar").count() == 1, f"Offline agent screen={screen_idx} missing anomaly bar"

                if blocked_reqs:
                    raise AssertionError(f"Offline bundle attempted external HTTP requests: {blocked_reqs}")
                if off_errors:
                    raise AssertionError(f"Offline bundle console/page errors: {off_errors}")
                print("[OK] All 12 screens in single-file OFFLINE HTML passed with ZERO network requests and ZERO errors")
                off_ctx.close()

            browser.close()
    finally:
        httpd.shutdown()
    return 0


if __name__ == "__main__":
    sys.exit(main())
