# PocketMate Website v2

## Features
- Calculator, percentage and discount calculators
- BMI, age, GST and EMI calculators
- Unit converter (length, weight, temperature)
- Local expense tracker, water tracker, manual step log
- Password generator, quick notes and stopwatch
- Responsive glass-style UI with layered 3D-inspired gradient background
- Firebase email/password login and signup integration

## Firebase setup (required for real accounts)
1. Create/open a project at https://console.firebase.google.com/ .
2. In Authentication > Sign-in method, enable **Email/Password**.
3. In Project settings > Your apps, create/select a Web app and copy its Firebase web config.
4. Open `firebase-config.js` and replace every placeholder with your own values.
5. Add your deployed website domain in Authentication > Settings > Authorized domains.
6. Serve the folder over HTTPS or localhost. ES modules/CDN imports may not work when opening the HTML directly as a `file://` URL.

## Important
- This is a static website; Firebase Authentication handles signup/login. Utility entries currently remain in the browser's local storage and are not synced to cloud.
- Firebase config values for a web app are client-side identifiers, not Admin credentials. Never upload a service-account JSON/private key to this website.
- No Firebase project credentials were supplied with this request, so the config file contains placeholders. Replace them before testing real login/signup.
- No paid backend or API is required for the tools themselves.
