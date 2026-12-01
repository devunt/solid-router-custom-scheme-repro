const fs = require("node:fs");
const path = require("node:path");
const { app, BrowserWindow, protocol } = require("electron");

const root = path.join(__dirname, "..", "dist");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

app.whenReady().then(() => {
  // Serves dist/ at app://example/, with index.html for unknown paths.
  protocol.handle("app", (request) => {
    const file = path.join(root, new URL(request.url).pathname);
    const found = fs.existsSync(file) && fs.statSync(file).isFile() ? file : path.join(root, "index.html");

    return new Response(fs.readFileSync(found), {
      headers: { "content-type": types[path.extname(found)] ?? "application/octet-stream" },
    });
  });

  new BrowserWindow({ width: 600, height: 400 }).loadURL("app://example/");
});

app.on("window-all-closed", () => app.quit());
