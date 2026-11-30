# Manual QA Release Checklist — Advent CV

Run through this checklist before deploying updates to GitHub Pages:

### Data & Rendering
- [ ] Page loads without console errors (`F12` → `Console`).
- [ ] Header renders name, role, bio, skill tags, and clickable contact links from `content.js`.
- [ ] Browser tab displays the page title and custom SVG favicon.

### Localization (`RU` / `EN`)
- [ ] Default URL opens the Russian version (`content.js` + `i18n.js`).
- [ ] Appending `?lang=en` to the URL loads the English version (`content-en.js` + `i18n.js`) and translates all UI controls and modals.
- [ ] Clicking the language toggle button in the footer switches between `RU` and `EN` smoothly.

### Calendar & Current-Month Logic
- [ ] **Calendar mode (By Date):** Days up to today's date in the current month are unlocked; future tiles show a toast notification with the unlock date.
- [ ] **Recruiter mode (All Unlocked):** Clicking the footer mode toggle immediately unlocks all 31 cards (and clicking again restores current-month locking).

### UI, Persistence & Showcase Links
- [ ] Clicking an unlocked tile opens the modal; closing works via the `✕` button, backdrop click, and `Esc` key.
- [ ] Opened tiles persist in `localStorage` after a page refresh (`F5`) and clear completely via **Reset Progress**.
- [ ] Resume link (`./resume.pdf`), Day 18 test suite link (`./tests.html`), and Day 20 Engineering Lab link open properly.
- [ ] Responsive layout adapts cleanly on mobile viewports (`375px` width, 2-column grid).
