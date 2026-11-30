# E-Major Biznet · Front Desk

Mobile-first reception and executive-assistant app. No build step and no server:
open `index.html` in Chrome, Edge, Firefox or Safari. Served over https, it can be
installed to a phone's home screen (it ships a web manifest and offline service worker).

Default company: **E-Major Biznet** · 0594498084 · Airport City, Accra · Ghana
(change these, the logo and more under Settings > Company).

## Files
- `index.html` – sign-in page and app shell
- `css/styles.css` – mobile-first styles (bottom tab bar on phones, sidebar from 900 px)
- `js/app.js` – application logic, seed data, sign-in and permissions
- `manifest.webmanifest`, `sw.js`, `icon.svg` – installable/offline support

## Sample logins
| Username | Password | Name | Role | Pages available |
|---|---|---|---|---|
| selasi | Admin@2026 | Selasi Agbeko | Administrator | All pages, all Settings tabs |
| akua | Reception@2026 | Akua Boadu | Receptionist | Today, Reception, Notifications, Reports, Messages, Messenger, Schedule |
| naa | Assist@2026 | Naa Adjeley Lamptey | Executive assistant | Everything except Settings tabs other than Hosts |
| kwabena | CEO@2026 | Dr. Kwabena Osei-Bonsu | Host (CEO) | Host desk, Notifications, Messenger, Schedule |
| efua | CFO@2026 | Efua Mensah-Quartey | Host (CFO) | Host desk, Notifications, Messenger, Schedule |
| yaw | Legal@2026 | Yaw Darko | Host (Legal) | Host desk, Notifications, Messenger, Schedule |
| adwoa | COO@2026 | Adwoa Sarpong | Host (COO) | Host desk, Notifications, Messenger, Schedule |

## New in this version
- **One Messages page:** the old "Messages" (call log of outside callers) and "Messenger" (internal chat) are merged. Tabs: Chats, Sent, Compose, Read report and Call log (each tab only shows if the role has the matching permission).
- **WhatsApp-style chats:** conversation view with day separators, tap a message then Reply (or double-click), a quoted banner above replies that jumps to and highlights the original when clicked, and read receipts (sent time, "Pending for X", "Read at … · X after sending"). By default your own messages sit on the left and received ones on the right; change it under Settings > Preferences.
- **Alert sounds:** a chime plays for new messages and notifications, and a system notification (which uses the device's default sound) appears when the tab is in the background. Toggle with the Sound button (sidebar, or the account sheet on phones); allow notifications when the browser asks.
- **Meeting concluded:** the Host desk has a "Meeting concluded" button. It records the true end of the meeting (used for meeting-length analytics) and alerts reception to check the visitor out.
- **Import (Settings > Import data):** download a styled sample workbook (read-me, Visitors sheet with drop-downs, Lists sheet), fill it, upload it (.xlsx, .xls or .csv), review the preview and errors, import. No row limit: data is stored in IndexedDB and processed in chunks (20,000 rows import in about a second). Duplicates are skipped, unknown hosts and tags can be created, and each import can be undone.
- **Reports & business intelligence:** Overview (KPIs with period comparison, insights, trend, forecast), Visit log (searchable, sortable, Excel/CSV export), Hosts, Tag IDs (main ID report: who held each tag, utilisation, peak pool use, hold times, assignment log), Patterns (heat map, wait and meeting distributions, no-shows), Messages (read rate, time to read) and Imports (data quality, live vs imported). Filters: date range, host, live vs imported, and a single import batch.
- **Tag IDs everywhere:** tag shown in the visit log, reports and exports.
- **Login page:** a single fixed screen that never scrolls, with the app hidden behind it until you sign in.

## Notes
- Data lives in the browser (IndexedDB, with a localStorage fallback). Clear the site's data to reset to the sample data.
- Passwords are salted and hashed, but security is browser-only; use a server for real deployment.
- Delete the `DEMO` list in `js/app.js` before real use.
- Open `index.html` directly for everything except installing to the home screen, which needs https.
