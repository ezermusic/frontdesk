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
- **Mobile-first:** phone layout with top bar, bottom tab bar and bottom-sheet dialogs; large touch targets.
- **Host-ready button:** on the Host desk, each waiting visitor has "I'm ready: notify reception". Reception gets an alert on Today and Reception, a "Host ready" tag and a Notifications entry. Sign in as `efua`, notify for Nana Yaa Frimpong, then sign in as `akua` to see it. Two browser tabs with different users also sync live.
- **Visitor tag ID:** drop-down on the visitor form and on the entry-signature dialog. A tag is free again after check-out. Tags appear in reports and the CSV.
- **Settings page:** Company (name, tagline, phone, email, website, address, logo), Hosts, Visitor tags (single or range), Lists & templates (visit purposes, task categories, departments, message templates), Preferences (signature required, late/wait thresholds, idle sign-out) and Users & access (moved here).

## Notes
- Data is stored in the browser (localStorage). Clear the site's data to reset to the sample data.
- Passwords are salted and hashed, but security is browser-only; use a server for real deployment.
- Delete the `DEMO` list in `js/app.js` before real use.
- SMS and email are logged and opened through the device's mail or SMS app.
