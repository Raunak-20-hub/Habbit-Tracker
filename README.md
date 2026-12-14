# Habit Tracker — React + Vite (Browser-only persistence)

## Run
1. Extract the ZIP and open this folder in VS Code.
2. Open Terminal → New Terminal.
3. Run `npm.cmd install`
4. Run `npm.cmd run dev`
5. Open the localhost URL shown by Vite.

## Features
- Gmail-format validation (`@gmail.com`).
- Demo registration and login in the same browser.
- Habits saved in browser localStorage, separated by account email.
- Add, complete/uncomplete, and delete habits.
- Dashboard progress and empty state.
- No backend, database, API, or external authentication provider.

## Important limitations
- This version uses localStorage, so it does NOT comply with the original assignment rule that prohibits localStorage.
- Data stays only in this browser profile on this device. It does not sync to another device or browser.
- Clearing browser site data, using private/incognito mode, or changing browser profiles can remove or hide saved data.
- This is a demo, not secure authentication. Never use a real or reused password. The demo stores a SHA-256 password hash locally, not the password itself. A local hash is not a substitute for secure server-side authentication.
- Gmail format is checked, but mailbox ownership is not verified.
