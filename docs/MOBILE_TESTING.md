# Testing on a real phone

You have three options, from quickest to most realistic.

## 1. Same Wi-Fi (quickest)

```bash
npm run dev:lan          # development server, hot reload
# or, production-like (with the real security headers):
npm run build
npm run preview:lan      # http://<your-pc-ip>:4173
```

1. Connect the phone and the PC to the **same Wi-Fi**.
2. The terminal prints a `Network:` address such as `http://192.168.1.25:5173/`. Open it in the phone browser.
3. Windows: when the firewall asks, allow Node.js on **Private networks**. If the page does not load, check the PC's Wi-Fi profile is set to "Private".

Limits: over plain `http://` on a LAN address, browsers disable service workers, so offline mode and "Install app" will not work here. Everything else (layout, touch, fonts, quizzes, saving) does.

## 2. USB debugging (Android + Chrome): behaves like HTTPS

`localhost` counts as a secure context, so the service worker works.

1. On the phone enable *Developer options → USB debugging*, connect the cable.
2. On the PC open `chrome://inspect/#devices`, tick **Discover USB devices**, click **Port forwarding**, add `4173 → localhost:4173`.
3. Run `npm run build && npm run preview`, then open `http://localhost:4173` **on the phone**.
4. You can now test offline mode (DevTools → Application → Service Workers) and use the remote DevTools console.

## 3. Real HTTPS (what users get)

Push to GitHub; Netlify builds every push and every pull request into a **Deploy Preview** with its own HTTPS URL. Open it on the phone, then:

- Chrome menu → **Install app** / **Add to Home screen**
- Turn on airplane mode and open the app: it must still load.

## What to check

See `docs/TESTING.md` for the full checklist.
