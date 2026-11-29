# Adom Holdings · Front Desk

Reception and executive-assistant app for a Ghanaian company (Airport City, Accra).
No build step and no server: open `index.html` in Chrome, Edge, Firefox or Safari.

## Files
- `index.html` – sign-in page and app shell
- `css/styles.css` – styling (light and dark themes)
- `js/app.js` – application logic, seed data, sign-in and permissions

## Sample logins
| Username | Password | Name | Role | Pages available |
|---|---|---|---|---|
| selasi | Admin@2026 | Selasi Agbeko | Administrator | All pages, including Access |
| akua | Reception@2026 | Akua Boadu | Receptionist | Today, Reception, Reports, Messages, Messenger, Schedule |
| naa | Assist@2026 | Naa Adjeley Lamptey | Executive assistant | Everything except Access |
| kwabena | CEO@2026 | Dr. Kwabena Osei-Bonsu | Host (CEO) | Host desk, Notifications, Messenger, Schedule |
| efua | CFO@2026 | Efua Mensah-Quartey | Host (CFO) | Host desk, Notifications, Messenger, Schedule |
| yaw | Legal@2026 | Yaw Darko | Host (Legal) | Host desk, Notifications, Messenger, Schedule |
| adwoa | COO@2026 | Adwoa Sarpong | Host (COO) | Host desk, Notifications, Messenger, Schedule |

The administrator can change any role's permissions, add users and reset passwords on the Access page.

## Notes
- Data is stored in the browser (localStorage). To reset to the sample data, clear this site's data.
- Passwords are salted and hashed, sessions end after 20 minutes of inactivity, and five wrong attempts lock sign-in for 30 seconds. This is still browser-only security: for real deployment, move authentication and storage to a server.
- Before real use, delete the `DEMO` list in `js/app.js` (it powers the "Demo accounts" panel on the sign-in page) and the seeded users.
- SMS and email are logged in the Messenger and opened through your device's mail or SMS app; automatic sending needs a messaging provider.
