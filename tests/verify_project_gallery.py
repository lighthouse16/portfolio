"""Verify the built Projects gallery with Playwright. Run after npm run build."""
from contextlib import contextmanager
import functools
import http.server
import os
from pathlib import Path
import threading
from itertools import combinations
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
SHOTS = Path(os.environ.get("ORBIT_SHOTS", ROOT / "screenshots" / "orbit"))
CHROME = Path(os.environ.get("CHROME_PATH", r"C:\Program Files\Google\Chrome\Application\chrome.exe"))
PROJECTS = ["AppLynk", "Candyydate", "DeepFlood", "Baggage Recovery Copilot", "AI-mmi"]
HREFS = [
    "/projects/applynk/", "/projects/candyydate/", "/projects/deepflood/",
    "/projects/baggage-recovery-copilot/", "/projects/ai-mmi/",
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


@contextmanager
def static_server():
    handler = functools.partial(QuietHandler, directory=ROOT / "out")
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = threading.Thread(target=server.serve_forever)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}"
        finally:
            server.shutdown()
            thread.join()


def open_home(page, base):
    assert page.goto(base, wait_until="load").ok
    page.evaluate("() => document.fonts.ready")
    cards = page.locator("#project-cards > li")
    expect(cards).to_have_count(5)
    assert cards.locator("h3").all_text_contents() == PROJECTS
    assert cards.locator("a").evaluate_all("els => els.map(el => el.getAttribute('href'))") == HREFS
    assert cards.locator("img").evaluate_all("""els => els.every(img =>
        img.complete && img.naturalWidth === Number(img.getAttribute('width'))
        && new URL(img.currentSrc).origin === location.origin)""")
    assert page.evaluate("() => document.documentElement.scrollWidth === document.documentElement.clientWidth")
    return cards


def active_card(page, name):
    cards = page.locator("#project-cards > li")
    active = page.locator("#project-cards > li[data-active='true']")
    expect(active).to_have_count(1)
    expect(active.locator("h3")).to_have_text(name)
    expect(active.get_by_role("list", name="Project evidence").locator("li")).to_have_count(2)
    expect(page.get_by_role("button", name=f"Show {name}")).to_have_attribute("aria-current", "true")
    assert cards.evaluate_all("els => els.filter(el => el.getAttribute('aria-hidden') === 'true').length") == 4
    return active


def verify_orbit(page, base, size):
    cards = open_home(page, base)
    stage = page.locator('#projects [data-gallery="orbit"]')
    expect(stage).to_have_count(1)
    assert stage.evaluate("""el => el.clientWidth === document.querySelector('#projects-title').parentElement.clientWidth""")
    assert cards.first.locator("h3").evaluate("""el =>
        getComputedStyle(el).fontFamily === getComputedStyle(document.body).fontFamily
        && getComputedStyle(el).fontStretch === getComputedStyle(document.body).fontStretch""")
    controls = page.get_by_role("navigation", name="Project gallery")
    expect(controls).to_be_visible()
    expect(controls.get_by_text("Scroll to explore projects")).to_be_visible()
    assert controls.get_by_role("button").evaluate_all("els => els.map(el => el.getAttribute('aria-label'))") == [
        f"Show {name}" for name in PROJECTS
    ]
    active_card(page, "AppLynk")
    start = stage.evaluate("el => el.getBoundingClientRect().top + scrollY - 84")
    page.evaluate("top => window.scrollTo({top, behavior:'instant'})", start + 5)
    page.wait_for_function("() => Math.abs(document.querySelector('[data-gallery=orbit]').getBoundingClientRect().top - 84) < 2")
    settled_center = active_card(page, "AppLynk").bounding_box()
    assert abs(settled_center["x"] + settled_center["width"] / 2 - size[0] / 2) <= 8
    assert cards.evaluate_all("""els => els
        .sort((a, b) => a.getBoundingClientRect().x - b.getBoundingClientRect().x)
        .map(el => el.querySelector('h3').textContent)""") == [
        "Baggage Recovery Copilot", "AI-mmi", "AppLynk", "Candyydate", "DeepFlood"
    ]

    page.mouse.move(size[0] / 2, size[1] / 2)
    scroll_step = round(max(220, min(300, size[1] / 3)))
    for name in PROJECTS[1:]:
        page.mouse.wheel(0, scroll_step)
        active_card(page, name)

    page.mouse.wheel(0, scroll_step)
    page.wait_for_function("""() =>
        document.querySelector('[data-gallery=orbit]').getBoundingClientRect().top < 70""")
    active_card(page, PROJECTS[-1])
    page.mouse.wheel(0, -(scroll_step + 10))
    page.wait_for_function("""() =>
        Math.abs(document.querySelector('[data-gallery=orbit]').getBoundingClientRect().top - 84) < 2""")
    active_card(page, PROJECTS[-1])
    for name in reversed(PROJECTS[:-1]):
        page.mouse.wheel(0, -scroll_step)
        active_card(page, name)

    page.mouse.wheel(0, -scroll_step)
    page.wait_for_function("""() =>
        document.querySelector('[data-gallery=orbit]').getBoundingClientRect().top > 100""")
    active_card(page, PROJECTS[0])

    for name in PROJECTS:
        controls.get_by_role("button", name=f"Show {name}").click()
        active = active_card(page, name)
        assert active.get_by_role("list", name="Project evidence").evaluate("""el => {
            const card = el.closest('a').getBoundingClientRect();
            return card.bottom - el.getBoundingClientRect().bottom >= 8;
        }"""), f"Evidence reaches the bottom of {name} at {size}"
    expect(cards.nth(2).get_by_text("52.6% lower RMSE vs. persistence")).to_be_visible()

    if size[0] == 1440:
        link = page.get_by_role("link", name="Open AI-mmi")
        link.focus()
        page.keyboard.press("Home")
        active_card(page, "AppLynk")
        expect(page.get_by_role("link", name="Open AppLynk")).to_be_focused()
        page.keyboard.press("ArrowRight")
        active_card(page, "Candyydate")
        expect(page.get_by_role("link", name="Open Candyydate")).to_be_focused()
        page.set_viewport_size({"width": 1200, "height": size[1]})
        page.wait_for_function("""() => {
            const stage = document.querySelector('[data-gallery=orbit]');
            return stage?.clientWidth === document.querySelector('#projects-title').parentElement.clientWidth;
        }""")
        active_card(page, "Candyydate")
        page.get_by_role("link", name="Open Candyydate").click()
        page.wait_for_url("**/projects/candyydate/")
        expect(page.locator("h1")).to_be_visible()
        response = page.go_back(wait_until="load")
        assert response is None or response.ok
        expect(page.locator("#project-cards")).to_have_count(1)
        page.emulate_media(reduced_motion="reduce")
        expect(page.locator('[data-gallery="orbit"]')).to_have_count(0)
        expect(page.get_by_role("link", name="Open Baggage Recovery Copilot")).to_be_visible()
        page.emulate_media(reduced_motion="no-preference")
        expect(stage).to_have_count(1)
        page.set_viewport_size({"width": 1440, "height": size[1]})

    page.get_by_role("button", name="Show AppLynk").click()
    active_card(page, "AppLynk")
    page.wait_for_timeout(225)
    bounds = page.get_by_role("link", name="Open AppLynk").bounding_box()
    assert 1.32 <= bounds["height"] / bounds["width"] <= 1.36
    active_image = active_card(page, "AppLynk").locator("img")
    media_ratio = active_image.evaluate("img => img.parentElement.offsetHeight / img.closest('a').offsetHeight")
    assert 0.49 <= media_ratio <= 0.53
    header = page.locator("body > header").bounding_box()
    assert bounds["y"] > header["y"] + header["height"]
    assert bounds["y"] + bounds["height"] < size[1]
    assert controls.bounding_box()["y"] + controls.bounding_box()["height"] <= size[1]
    page.screenshot(path=SHOTS / f"{size[0]}x{size[1]}-orbital-gallery.png")
    print(f"{size[0]}x{size[1]}: orbit, scroll, controls and in-viewport details passed", flush=True)


def verify_static(page, base, label):
    cards = open_home(page, base)
    expect(page.locator('[data-gallery="orbit"]')).to_have_count(0)
    expect(page.get_by_role("navigation", name="Project gallery")).to_have_count(0)
    assert cards.evaluate_all("els => els.every(el => el.dataset.active === 'true' && !el.hasAttribute('aria-hidden'))")
    for title, card in zip(PROJECTS, cards.all(), strict=True):
        expect(card.get_by_role("link", name=f"Open {title}")).to_be_visible()
        expect(card.get_by_role("list", name="Project evidence").locator("li")).to_have_count(2)
        expect(card.get_by_role("list", name="Skills").locator("li").first).to_be_visible()
    boxes = [card.bounding_box() for card in cards.all()]
    for a, b in combinations(boxes, 2):
        assert (a["x"] + a["width"] <= b["x"] + 1 or b["x"] + b["width"] <= a["x"] + 1 or
                a["y"] + a["height"] <= b["y"] + 1 or b["y"] + b["height"] <= a["y"] + 1)
    page.locator("#projects").evaluate("el => el.scrollIntoView({behavior:'instant'})")
    page.screenshot(path=SHOTS / f"{label}.png")
    print(f"{label}: all five previews and links available without pinning", flush=True)


def main():
    SHOTS.mkdir(parents=True, exist_ok=True)
    with static_server() as base, sync_playwright() as p:
        browser = p.chromium.launch(**({"executable_path": str(CHROME)} if CHROME.is_file() else {}))
        for width, height in ((1000, 700), (1366, 768), (1440, 900), (1920, 1080)):
            page = browser.new_page(viewport={"width": width, "height": height})
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            verify_orbit(page, base, (width, height))
            assert not errors, errors
            page.close()
        for label, options in (
            ("mobile", {"viewport": {"width": 390, "height": 844}, "has_touch": True}),
            ("tablet", {"viewport": {"width": 820, "height": 1024}, "has_touch": True}),
            ("reduced-motion", {"viewport": {"width": 1440, "height": 900}, "reduced_motion": "reduce"}),
            ("no-javascript", {"viewport": {"width": 1440, "height": 900}, "java_script_enabled": False}),
        ):
            page = browser.new_page(**options)
            verify_static(page, base, label)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
