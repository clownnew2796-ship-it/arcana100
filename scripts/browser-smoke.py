"""Browser smoke test; isolated synthetic saves, no production access."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]

def run():
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT / "dist")))
    Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            for width, height, mobile in [(393, 852, True), (1280, 800, False)]:
                context = browser.new_context(viewport={"width": width, "height": height}, is_mobile=mobile, has_touch=mobile)
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(url) else route.abort())
                page.goto(url)
                expect(page.get_by_role("button", name="冒険をはじめる")).to_be_visible()
                page.get_by_role("button", name="冒険をはじめる").click()
                expect(page.get_by_role("button", name="この相棒と冒険する")).to_have_count(3)
                page.get_by_role("button", name="この相棒と冒険する").first.click()
                expect(page.locator(".battle-dashboard")).to_be_visible()
                before = page.evaluate("JSON.stringify(S)")
                page.locator(".card-info").first.click()
                expect(page.locator("#detail")).to_be_visible()
                assert page.evaluate("JSON.stringify(S)") == before, "Inspect mutated battle state"
                page.locator("#detail").evaluate("(d) => d.close()")
                old_mana = page.evaluate("S.manaMax")
                page.locator(".charge-direct:not([disabled])").first.click()
                expect(page.locator("#battle-info")).to_be_visible()
                page.get_by_role("button", name="チャージする", exact=True).click()
                assert page.evaluate("S.manaMax") == old_mana + 1
                assert page.evaluate("S.charged") is True
                page.get_by_role("button", name="保存", exact=True).click()
                page.get_by_role("button", name="今の状態をセーブ").click()
                expect(page.get_by_role("status")).to_contain_text("途中セーブしました")
                assert page.evaluate("JSON.parse(localStorage.getItem('arcana100-checkpoint-v1')).state.manaMax") == old_mana + 1
                page.reload()
                expect(page.locator(".battle-dashboard")).to_be_visible()
                assert page.evaluate("S.manaMax") == old_mana + 1
                page.get_by_role("button", name="カード図鑑", exact=True).click()
                expect(page.get_by_role("button", name="人物図鑑 10人")).to_be_visible()
                page.get_by_role("button", name="冒険", exact=True).click()
                expect(page.locator(".battle-dashboard")).to_be_visible()
                page.get_by_role("button", name="ターン終了", exact=True).click()
                assert page.evaluate("S.turn") >= 2 or page.evaluate("S.phase") != "battle"
                assert not errors, errors
                print(f"PASS browser smoke {width}x{height} mobile={mobile}")
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == "__main__":
    run()
