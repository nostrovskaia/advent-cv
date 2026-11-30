# Manual QA Release Checklist

Run through this checklist before deploying updates to GitHub Pages:

### Data & Rendering
- [ ] Page loads without console errors (`F12` → `Console`).
- [ ] Header renders name, role, bio, skill tags, and clickable contact links from `content.js`.
- [ ] Browser tab displays the page title and custom SVG favicon.

### Calendar & Mode Logic
- [ ] **Date-locked mode:** Days up to the current date (calculated from `startDate`) are unlocked; future tiles show a toast with the exact unlock date.
- [ ] **Stealth footer toggle:** Switches between date-locked mode and "all unlocked" mode immediately.
- [ ] **Energy modes (Career Orbit):** Switching between `minimum`, `normal`, and `maximum` updates the displayed task and persists across page reloads.

### UI, Persistence & Links
- [ ] Clicking an unlocked tile opens the modal; closing works via the `✕` button, backdrop click, and `Esc` key.
- [ ] Opened tiles persist in `localStorage` after a page refresh (`F5`) and clear completely via **Reset Progress**.
- [ ] Relative links (e.g., `./resume.pdf`, `./tests.html`) and cross-project links open properly.
- [ ] Responsive layout adapts cleanly on mobile viewports (`375px` width, 2-column grid).
