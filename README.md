# Building Rule calculator

Phone calculator (installable PWA) for LENSFED members, by the Building Rule Sub Committee.
Covers Kerala Panchayat (KPBR) and Municipality (KMBR) Building Rules 2019, as amended by G.O.(P) No. 54/2025 and 53/2025:
parking (Rule 29), overhead electric line clearance (Rule 22(5)), sanitation (Rule 34) and coverage/FSI (Rule 27).

Static site, no build step. Served by GitHub Pages from the main branch root: https://whitelandjose-del.github.io/building-rule-calculator/
`rule-notes.md` lists every value and the gazette page it came from.

A quick-check tool: confirm against the gazette before submitting drawings.

Live app: https://whitelandjose-del.github.io/building-rule-calculator/

## Who uses the app
On first open the app asks for name, mobile, email, place and profession (once per device) and records one "opened" row per day.
Both go to a Google Sheet through the Apps Script web app in `tracking/apps-script.gs`. Paste its `/exec` URL into `TRACK_URL` in `index.html`; empty switches it off.
