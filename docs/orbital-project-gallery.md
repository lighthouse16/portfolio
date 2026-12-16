# Review the orbital Projects gallery

Run `npm ci`, `npm run build`, then `python -m http.server 8173 --bind 127.0.0.1 --directory out`. Open <http://127.0.0.1:8173/#projects>. Scroll through the pinned desktop fan or select a project with the visible controls. With focus inside the gallery, Left and Right cycle between adjacent projects, and Home and End select the endpoints. Narrow or touch viewports, reduced motion, and no JavaScript show all five complete previews in the static layout.

AppLynk and DeepFlood link to their existing case studies. AI-mmi, Candyydate, and Baggage Recovery Copilot link to internal project references. The gallery uses 1280 × 768 WebP crops from the public homepages, captured at 3× pixel density on December 16, 2026. The crops show the AppLynk, AI-mmi, and Candyydate hero sections, the DeepFlood validation chart, and the Baggage flight-risk queue with synthetic data. The Baggage reference page uses the physical SmartTag photo from the [approved assets](project-visual-assets.md).

Checks: `npm run lint`, `npx --no-install tsc --noEmit`, `node tests/project-orbit.mjs` (Node 22), `python tests/verify_project_gallery.py`, and `python verify_pages.py`. Browser verification uses Python Playwright with installed Chrome or Playwright Chromium and serves the fresh export on loopback. Set `ORBIT_SHOTS` to override the screenshot output directory.
