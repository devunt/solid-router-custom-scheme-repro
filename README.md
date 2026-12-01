# solid-router custom scheme repro

Electron app that serves a Solid build from `app://example/`. Clicking a link reloads the whole page instead of navigating on the client.

```sh
npm install
npm run build
npm start
```

The page shows how many full page loads happened in this window. Click "About": the count goes to 2.

Over http the same build stays at 1:

```sh
npm run preview
```

`@solidjs/router` 2.0.1 skips links whose scheme isn't `http:` or `https:` in `anchorUrl` (`src/data/events.ts`), so `app:` links fall through to the browser.
