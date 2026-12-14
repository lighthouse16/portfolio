# Review the orbital Projects gallery

Run `npm ci`, `npm run build`, then `python -m http.server 8173 --bind 127.0.0.1 --directory out`. Open <http://127.0.0.1:8173/#projects>. From the heading, scroll down until the card stack pins; continue through the spread and its hold phase. Scroll up to collapse along the same path. With a keyboard, tab to **Show all five projects** and press Enter. Narrow/touch viewports keep the native scroll stack; reduced motion or no JavaScript uses the static card list.

AppLynk and DeepFlood link to their existing case studies. AI-mmi, Candyydate, and Baggage Recovery Copilot link to stable, clearly labeled internal project references until full case studies are available. Origins are stored in the shared project data; Experience and Honors content stays unchanged. Baggage uses the physical SmartTag photo from the [approved assets](project-visual-assets.md), not the synthetic dashboard.

Checks: `npm run lint`, `npx --no-install tsc --noEmit`, `node tests/project-orbit.mjs` (Node 22), `python tests/verify_project_gallery.py`, and `python verify_pages.py`. Browser verification uses Python Playwright with installed Chrome or Playwright Chromium and serves the fresh export on loopback. Set `ORBIT_SHOTS` to override the screenshot output directory.
