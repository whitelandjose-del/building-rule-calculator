# Building Rule calculator

Phone calculator (installable PWA) for LENSFED members, by the Building Rule Sub Committee.
Covers Kerala Panchayat (KPBR) and Municipality (KMBR) Building Rules 2019, as amended by G.O.(P) No. 54/2025 and 53/2025, and 36/2026 and 37/2026:
parking (Rule 29), overhead electric line clearance (Rule 22(5)), sanitation (Rule 34), coverage/FSI (Rule 27) and access width (Rule 28).

Static site, no build step. Served by GitHub Pages from the main branch root: https://whitelandjose-del.github.io/building-rule-calculator/
`rule-notes.md` lists every value and the gazette page it came from.

A quick-check tool: confirm against the gazette before submitting drawings.

Live app: https://whitelandjose-del.github.io/building-rule-calculator/

## Q & A tab
`qa.js` holds the prepared answers (Malayalam and English question, answer, rule number) and the small matcher that finds the closest ones on the phone. No server, no AI, no running cost.
To add an answer, copy an entry in `qa.js`, check it against the gazette, update `QA_CHECKED`, and bump `CACHE` in `sw.js`.

## Who uses the app
On first open the app asks for name, mobile, email, place and profession (once per device) and records one "opened" row per day.
Both go to a Google Sheet through the Apps Script web app in `tracking/apps-script.gs`. Paste its `/exec` URL into `TRACK_URL` in `index.html`; empty switches it off.

`zones.js` and `zones/<id>.json` hold the "Zones" tab: Master Plan status of all 93 municipalities and corporations, and the zoning tables of the plans that could be read (sources are in `zones.js`).
To add a plan, add an entry to `ZN_P` in `zones.js`, put its table in `zones/<id>.json` in the same shape, and bump `CACHE` in `sw.js`.
