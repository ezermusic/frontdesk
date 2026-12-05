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
| akosua | Kumasi@2026 | Akosua Frimpong | Receptionist · Kumasi Branch only | Same as the Head Office receptionist, for Kumasi |
| kwadwo | Branch@2026 | Kwadwo Ampofo | Host · Kumasi branch manager | Host desk, Brief, Notifications, Messages, Schedule (Kumasi) |
| ekow | Takoradi@2026 | Ekow Essel | Host · Takoradi branch manager | Same, for Takoradi |
| gyasi | Regional@2026 | Nana Ama Gyasi | Executive assistant · all 3 branches | As the assistant, switching between branches; can transfer visitors; no "All branches" view until granted |

## New in this version
- **WhatsApp-Web-style Messages page:** people and chats sit in a sidebar on the left (existing chats first with preview, time and unread count, then everyone else under "People"; search plus All / Unread / Groups filters). Click anyone to open the conversation on the right; an empty chat shows "No messages yet. Say hello." Only two tabs remain: Chats and Read report.
  - **Chat with everyone:** direct chats between any accounts (across branches), the branch front desk, an All staff channel (only people with the "Post in the All staff channel" permission post) and a team channel per branch.
  - **Attachments:** attach any kind or format of file (several per message, up to 25 MB each); images show as thumbnails, other files as download cards. Files are kept in the browser's own file store.
  - **Scheduled messages:** the clock button sends later (pick a time or use "In 1 hour" / "Tomorrow 08:00"). Pending messages show dashed to the sender with Send now and Cancel; recipients see nothing until delivery. The app delivers them, so it must be open somewhere at that time (it catches up when next opened).
  - **Still included:** replies with quoted banners that jump to the original, read ticks with time-to-read, "Read by n of N" in groups, unread badges and sound, private read reports. Visitor SMS or email: use the Message button on a visitor row on Reception, which opens that visitor's chat.
- **Call log moved to Reception:** the Reception page has a switch, "Log a visit" or "Log a call". Calls (who, message, phone, urgency, mark returned, delete) now live there; the Reception badge counts waiting visitors plus unreturned calls. The call-log permissions are now labelled "View / Manage the call log (on Reception)".
- **Collapsible sidebars:** the main menu and the chat list each have an icon-only collapse button. The main menu shrinks to an icon rail, the chat list hides so the conversation fills the screen; both remember your choice.
- **Alert sounds:** a chime plays for new messages and notifications, and a system notification (which uses the device's default sound) appears when the tab is in the background. Toggle with the Sound button (sidebar, or the account sheet on phones); allow notifications when the browser asks.
- **Meeting concluded:** the Host desk has a "Meeting concluded" button. It records the true end of the meeting (used for meeting-length analytics) and alerts reception to check the visitor out.
- **Import (Settings > Import data):** download a styled sample workbook (read-me, Visitors sheet with drop-downs, Lists sheet), fill it, upload it (.xlsx, .xls or .csv), review the preview and errors, import. No row limit: data is stored in IndexedDB and processed in chunks (20,000 rows import in about a second). Duplicates are skipped, unknown hosts and tags can be created, and each import can be undone.
- **Reports & business intelligence:** Overview (KPIs with period comparison, insights, trend, forecast), Visit log (searchable, sortable, Excel/CSV export), Hosts, Tag IDs (main ID report: who held each tag, utilisation, peak pool use, hold times, assignment log), Patterns (heat map, wait and meeting distributions, no-shows), Messages (read rate, time to read) and Imports (data quality, live vs imported). Filters: date range, host, live vs imported, and a single import batch.
- **Tag IDs everywhere:** tag shown in the visit log, reports and exports.
- **Login page:** a single fixed screen that never scrolls, with the app hidden behind it until you sign in.

- **Returning visitors:** type a phone number at registration and, if the person has visited before, their name, company, email, purpose and host are filled in, with a note on their last visit. A "Returning · visit N" tag appears on their row.
- **Host availability:** hosts set Available, In a meeting or Away (with a note such as "back at 14:30") on the Host desk. "In a meeting" is also set automatically while a visitor is with them. Reception sees it on Today and Reception, in the visitor form when a host is chosen, and on the lobby screen. Status resets each day.
- **Lobby display:** a TV or tablet screen with the waiting queue (names shown as first name and initial by default), a welcome message, a "Please go to reception" prompt when a host is ready, and host availability. Refreshes by itself; open display mode for full screen, Esc to exit.
- **Daily brief:** one page with the day's visitors and agenda on a single timeline, needs-attention alerts, priority tasks, calls to return, unread messages and the host's status, with a Print button. Users marked "Executive" (Settings > Users & access) also see tasks and calls.

- **Multi-branch:** the app now runs several branches (demo: Head Office, Kumasi, Takoradi). Every branch has its own hosts, tag pool, visitors, agenda, tasks, call log, notifications, import history and front-desk inbox. People only see and change what belongs to the branch they are working in.
  - **Branch switcher** (sidebar on desktop, top bar on phones) appears for anyone with more than one branch. "All branches" is a consolidated view, offered only with the permission below; new records made there go to the user's first branch.
  - **Branch access per user:** Settings > Users & access has branch tick-boxes on every user (or "All branches"). Users can't sign in if none of their branches is active.
  - **Settings > Branches:** add, edit and deactivate branches (history is kept; a branch with data is never deleted).
  - **Transfers:** a "Transfer" button on expected or waiting visitors moves them to another branch and host; their tag is released and the new host is notified.
  - **Analytics:** reports respect the branch scope, with a Branches tab (visits, waits, no-shows, tags out of pool, insights) in consolidated view, a Branch column in the visit log and exports, and a "Branches right now" panel on Today.
  - **Imports** go into the branch you are working in, or the branch of the matched host.
  - **New permissions:** *Add, edit and deactivate branches* (`manage_branches`), *View all branches together* (`view_all_branches`) and *Transfer visitors between branches* (`transfer_visitors`). Role permissions say what a person can do; branch access says where.

## Notes
- Data lives in the browser (IndexedDB, with a localStorage fallback). Clear the site's data to reset to the sample data.
- Passwords are salted and hashed, but security is browser-only; use a server for real deployment.
- Existing data is upgraded automatically: everything becomes part of "Head Office" and current users keep their access there (administrators get all branches).
- Delete the `DEMO` list in `js/app.js` before real use.
- Open `index.html` directly for everything except installing to the home screen, which needs https.
