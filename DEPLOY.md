# Deploy to Firebase Hosting

Firebase is configured. Deploy from a terminal (PowerShell or Command Prompt).

## First-time setup

1. **Login and link a Firebase project**
   ```bash
   npx firebase-tools login
   npx firebase-tools use --add
   ```
   Select an existing project or create one in the [Firebase Console](https://console.firebase.google.com).

2. **Deploy**
   ```bash
   npx firebase-tools deploy --only hosting
   ```

## Later deploys

From this folder:

```bash
npx firebase-tools deploy --only hosting
```

The CLI will print your live URL (e.g. `https://buyers-guide-lp.web.app`).

## Config

- **Public directory:** `.` (this folder — `index.html`, `styles.css`, `script.js` are at the root)
- **Config file:** `firebase.json`
