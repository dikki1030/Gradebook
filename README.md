# Computer Organization Gradebook

NCHU CSE 3259 · Fall 2026 · Orbit edition

The student dashboard includes Orbit, Flow and All scores. Signal Lab includes the four-bit logic bench and Night Run. The TA interface supports spreadsheet editing and Excel import and export.

## Source snapshot

The Cloudflare Pages application is in `site/`. This copy intentionally excludes grades, the roster, enrollment exclusions, access material and contact details. It is not a production backup. Do not deploy it over the live gradebook.

To configure a separate instance, bind a Cloudflare D1 database as `DB`, provide the encrypted roster through the Worker secret `ROSTER_CIPHERTEXT`, and configure matching public verification keys in grades.js and _worker.js, plus a properly wrapped TA key in grades.js. Keep the unwrapped private key and class code outside the repository. Replace the example contact in index.html. Student and TA sign-in require this separate setup. A shared class code grants access to the class roster. Student selection alone does not verify identity.
