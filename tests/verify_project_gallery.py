"""Verify the built portfolio with isolated Chromium. Run after `npm run build`."""
from contextlib import contextmanager
import functools
import http.server
import os
from pathlib import Path
import re
import sys
import threading
from itertools import combinations
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
SIZES = [(1920, 1080), (1440, 900), (1366, 768), (1024, 768), (768, 1024), (390, 844)]
PROJECTS = ["applynk", "ai-mmi", "candyydate", "deepflood", "baggage-recovery-copilot"]
TITLES = ["AppLynk", "AI-mmi", "Candyydate", "DeepFlood", "Baggage Recovery Copilot"]
SHOTS = Path(os.environ.get("ORBIT_SHOTS", ROOT / "screenshots" / "orbit"))
CHROME = Path(os.environ.get("CHROME_PATH", r"C:\Program Files\Google\Chrome\Application\chrome.exe"))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def snapshot(page):
    return page.evaluate("""() => {
      const stage = document.querySelector('#project-cards').closest('[data-gallery], [data-stack], .container');
      const rect = el => { const {x,y,width,height,bottom,right} = el.getBoundingClientRect(); return {x,y,width,height,bottom,right}; };
      const nav = document.querySelector('body > header');
      const cards = [...stage.querySelectorAll('[data-project]')].map(el => ({
        ...rect(el), inert: el.inert, style: el.style.transform,
        hit: document.elementFromPoint(el.getBoundingClientRect().x + el.offsetWidth/2, el.getBoundingClientRect().y + el.offsetHeight/2)?.closest('[data-project]') === el,
      }));
      return { cards, stage: rect(stage), title: rect(document.querySelector('#projects-title')), experience: rect(document.querySelector('#experience')),
        header: nav.getBoundingClientRect().bottom, viewport: [innerWidth, innerHeight], xOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        orbit: stage.dataset.gallery === 'orbit', stack: 'stack' in stage.dataset, expanded: stage.dataset.expanded === 'true',
        spacer: stage.parentElement.classList.contains('pin-spacer'), scroll: scrollY };
    }""")


def scroll(page, y):
    page.evaluate("y => window.scrollTo({top:y, behavior:'instant'})", y)
    # Allow the scroll scrub to settle before comparing exact poses.
    page.wait_for_function("y => Math.abs(window.scrollY - y) <= 1", arg=y)
    page.evaluate("""() => new Promise(resolve => {
      const card = document.querySelector('[data-project="applynk"]');
      let previous = card.style.transform;
      let changedAt = performance.now();
      function settle(now) {
        if (card.style.transform !== previous) {
          previous = card.style.transform;
          changedAt = now;
        }
        if (now - changedAt >= 200) resolve();
        else requestAnimationFrame(settle);
      }
      requestAnimationFrame(settle);
    })""")


def overlap(a, b):
    return a['x'] < b['right'] - 1 and b['x'] < a['right'] - 1 and a['y'] < b['bottom'] - 1 and b['y'] < a['bottom'] - 1


def setup(page, base):
    response = page.goto(base, wait_until="load")
    assert response and response.status == 200
    page.evaluate("() => document.fonts.ready.then(() => true)")
    expect(page.locator('#project-cards [data-project]')).to_have_count(5)
    assert page.locator('#project-cards [data-project]').evaluate_all("els => els.map(el => el.dataset.project)") == PROJECTS
    assert page.locator('#project-cards h3').all_text_contents() == TITLES
    covers = page.locator('#project-cards img')
    assert covers.evaluate_all("""els => els.every(i =>
      i.complete && i.naturalWidth === 1280 && i.naturalHeight === 768 &&
      new URL(i.currentSrc).origin === location.origin
    )""")
    assert covers.evaluate_all("els => els.map(i => new URL(i.currentSrc).pathname)") == [
        f'/projects/{slug}/covers/homepage-detail.webp' for slug in PROJECTS
    ]
    assert page.locator('#project-cards a').evaluate_all("els => els.map(el => el.getAttribute('href'))") == [f'/projects/{slug}/' for slug in PROJECTS]
    assert snapshot(page)['xOverflow'] == 0


def browser_error_handler(page, errors):
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(f"{msg.text} [{msg.location.get('url', '')}]") if msg.type == 'error' else None)


def verify_orbit(page, size, record=False):
    frame = snapshot(page)
    assert frame['orbit'] and frame['spacer'] and not frame['stack'], frame
    width, height = size
    start = frame['stage']['y'] + frame['scroll'] - 80
    length = round(max(840, height * 1.12))
    travel = length * 0.9
    observed = {}
    for percent in (0, 25, 50, 75, 100, 110):
        scroll(page, start + travel * percent / 100 + 2)
        state = snapshot(page)
        assert abs(state['stage']['y'] - 80) <= 2, (size, percent, state)
        assert state['experience']['bottom'] < state['stage']['y'], (size, percent, state)
        assert state['title']['bottom'] < state['stage']['y'], (size, percent, state)
        assert state['xOverflow'] == 0
        for card in state['cards']:
            assert card['x'] >= 0 and card['right'] <= width and card['y'] >= state['header'] and card['bottom'] <= height, (size, percent, card)
        if percent < 100:
            assert [c['inert'] for c in state['cards']] == [False, True, True, True, True]
            assert not state['expanded']
            if percent == 0:
                assert all(overlap(state['cards'][0], card) for card in state['cards'][1:])
                assert state['cards'][0]['hit'], 'AppLynk must stay on top of the pile'
                front = state['cards'][0]
                assert max(abs(c['x'] - front['x']) for c in state['cards']) < front['width'] * 0.13
                assert max(abs(c['y'] - front['y']) for c in state['cards']) < front['height'] * 0.15
            elif percent == 50:
                cards = state['cards']
                assert any(overlap(a, b) for a, b in combinations(cards, 2)), 'Cards separated too early'
                centers = [card['x'] + card['width'] / 2 for card in cards]
                assert max(centers) - min(centers) > cards[0]['width'] * 0.7, (size, percent, 'Cards did not fan out', state)
        else:
            assert state['expanded'] and all(not c['inert'] and c['hit'] for c in state['cards']), state
            assert all(not overlap(a, b) for a, b in combinations(state['cards'], 2)), state
            min_card_width = {1920: 450, 1440: 416, 1366: 368}.get(width, 0)
            assert all(card['width'] >= min_card_width for card in state['cards']), (size, state['cards'])
            centers = [(c['x'] + c['width']/2, c['y'] + c['height']/2) for c in state['cards']]
            assert centers[0][1] == min(y for _, y in centers) and centers[1][0] > centers[0][0] > centers[4][0]
            assert centers[2][0] > centers[3][0] and centers[2][1] > centers[1][1] and centers[3][1] > centers[4][1]
        observed[percent] = [c['style'] for c in state['cards']]
        if (record and percent <= 100) or percent == 100:
            page.screenshot(path=SHOTS / f'{width}x{height}-orbit-{percent:03}.png', animations='allow')
    assert len({tuple(v) for p, v in observed.items() if p <= 100}) == 5, observed
    rotations = [float(observed[p][0].split('rotate(')[1].split('deg)')[0]) for p in (0, 25, 50, 75)]
    assert max(rotations) - min(rotations) > 10, 'Foremost card must visibly rotate'
    assert observed[100] == observed[110], 'Settled hold changed card pose'
    scroll(page, start + length - 8)
    before = snapshot(page)
    scroll(page, start + length + 12)
    after = snapshot(page)
    assert 9 <= before['stage']['y'] - after['stage']['y'] <= 16, (before['stage'], after['stage'])
    assert all(abs(a['y'] - b['y']) <= 31 for a,b in zip(before['cards'], after['cards']))
    transform_values = re.compile(r'(?<![a-z])-?\d+(?:\.\d+)?')
    for percent in (100, 75, 50, 25, 0):
        scroll(page, start + travel * percent / 100 + 2)
        for card, forward in zip(snapshot(page)['cards'], observed[percent]):
            current = map(float, transform_values.findall(card['style']))
            expected = map(float, transform_values.findall(forward))
            assert all(abs(a - b) <= 0.01 for a, b in zip(current, expected, strict=True)), (
                size, percent, 'Reverse drift', card['style'], forward)
    return start, length


@contextmanager
def static_server():
    handler = functools.partial(QuietHandler, directory=ROOT / 'out')
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        thread = threading.Thread(target=server.serve_forever)
        thread.start()
        try:
            yield f'http://127.0.0.1:{server.server_port}'
        finally:
            server.shutdown()
            thread.join()


def main():
    SHOTS.mkdir(parents=True, exist_ok=True)
    with static_server() as base, sync_playwright() as p:
        options = {'executable_path': str(CHROME)} if CHROME.is_file() else {}
        browser = p.chromium.launch(**options)
        for width, height in SIZES:
            errors = []
            touch = width <= 1024
            context = browser.new_context(viewport={'width':width, 'height':height}, has_touch=touch)
            page = context.new_page()
            browser_error_handler(page, errors)
            setup(page, base)
            page.wait_for_function("() => !!document.querySelector('#projects [data-gallery], #projects [data-stack]')")
            current = snapshot(page)
            if width >= 1366:
                start, length = verify_orbit(page, (width, height), width == 1440)
                if width == 1440:
                    show = page.get_by_role('button', name='Show all five projects')
                    show.focus()
                    page.keyboard.press('Enter')
                    expect(page.locator('#projects [data-expanded=true]')).to_have_count(1)
                    expect(page.get_by_role('link', name='Open AppLynk')).to_be_focused()
                    for viewport_width, stage_width in ((1200, 1152), (1440, 1392)):
                        page.set_viewport_size({'width': viewport_width, 'height': 900})
                        page.wait_for_function("""width => {
                          const stage = document.querySelector('#projects [data-expanded=true]');
                          return stage && Math.abs(stage.getBoundingClientRect().width - width) <= 1;
                        }""", arg=stage_width)
                        resized = snapshot(page)
                        assert abs(resized['stage']['y'] - 80) <= 2
                        assert not any(overlap(a, b) for a, b in combinations(resized['cards'], 2))
                    page.keyboard.press('Tab')
                    selected = page.get_by_role('link', name='Open AI-mmi', exact=True)
                    expect(selected).to_be_focused()
                    scroll(page, start + 8)
                    expect(show).to_be_focused()
                    page.set_viewport_size({'width': 980, 'height':768})
                    page.wait_for_function("() => document.querySelector('#projects [data-stack]') && !document.querySelector('.pin-spacer-projects-orbit')")
                    assert not snapshot(page)['spacer'] and not any(c['inert'] for c in snapshot(page)['cards'])
                    page.set_viewport_size({'width': 1440, 'height':900})
                    page.wait_for_function("() => !!document.querySelector('#projects [data-gallery=orbit]')")
                    expect(page.locator('.pin-spacer-projects-orbit')).to_have_count(1)
                    assert all(c['style'] for c in snapshot(page)['cards']), snapshot(page)
                    show.focus()
                    page.keyboard.press('Enter')
                    selected.click()
                    page.wait_for_url('**/projects/ai-mmi/')
                    expect(page.locator('.pin-spacer-projects-orbit')).to_have_count(0)
                    response = page.go_back(wait_until='load')
                    assert response is None or response.status == 200
                    expect(page.locator('#project-cards')).to_have_count(1)
                    expect(page.locator('.pin-spacer-projects-orbit')).to_have_count(1)
                    page.emulate_media(reduced_motion='reduce')
                    expect(page.locator('#projects [data-gallery], #projects [data-stack]')).to_have_count(0)
                    assert not snapshot(page)['spacer'] and not any(c['inert'] or c['style'] for c in snapshot(page)['cards'])
                    page.emulate_media(reduced_motion='no-preference')
                    expect(page.locator('.pin-spacer-projects-orbit')).to_have_count(1)
            elif current['orbit']:
                verify_orbit(page, (width, height))
            else:
                assert current['stack'] and not current['spacer']
                page.locator('#projects').evaluate("el => el.scrollIntoView({behavior:'instant'})")
                page.screenshot(path=SHOTS / f'{width}x{height}-stack.png')
                if width == 390:
                    baggage = page.get_by_role('link', name='Open Baggage Recovery Copilot')
                    baggage.evaluate("el => el.scrollIntoView({block:'center',behavior:'instant'})")
                    page.wait_for_timeout(150)
                    page.screenshot(path=SHOTS / '390x844-baggage-cover.png')
                    for slug, title in zip(PROJECTS, TITLES):
                        page.locator('#projects').evaluate("el => el.scrollIntoView({behavior:'instant'})")
                        link = page.get_by_role('link', name=f'Open {title}', exact=True)
                        link.evaluate("el => window.scrollTo({top:el.closest('[data-project]').getBoundingClientRect().top + scrollY - 310,behavior:'instant'})")
                        page.wait_for_timeout(100)
                        with page.expect_navigation() as nav:
                            link.click()
                        assert nav.value and nav.value.status == 200 and page.url == f'{base}/projects/{slug}/'
                        assert page.locator('h1').is_visible()
                        assert page.locator('link[rel=canonical]').get_attribute('href') == f'https://haidangtrih.me/projects/{slug}/'
                        page.go_back(wait_until='load')
                        expect(page.locator('#project-cards')).to_have_count(1)
            assert not errors, (width, height, errors)
            print(f'{width}x{height}: {"orbit" if current["orbit"] else "stack"} passed', flush=True)
            context.close()

        for options in ({'reduced_motion': 'reduce'}, {'java_script_enabled': False}):
            context = browser.new_context(viewport={'width':1440,'height':900}, **options)
            page = context.new_page()
            setup(page, base)
            state = snapshot(page)
            assert not state['orbit'] and not state['stack'] and not state['spacer']
            assert not any(c['inert'] or c['style'] for c in state['cards'])
            assert all(not overlap(a,b) for a,b in combinations(state['cards'],2))
            if 'reduced_motion' in options:
                page.locator('#projects').evaluate("el => el.scrollIntoView({behavior:'instant'})")
                page.screenshot(path=SHOTS / '1440x900-reduced-motion.png')
            context.close()
        print('Reduced motion and no-JavaScript fallback passed.', flush=True)
        browser.close()


if __name__ == '__main__':
    if sys.stdout.encoding != 'utf-8':
        sys.stdout.reconfigure(encoding='utf-8')
    main()
