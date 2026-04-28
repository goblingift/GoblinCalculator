# Goblin Calculator — Build, Package & Deploy

## Prerequisites

- Node.js >= 18
- npm >= 9
- A running Liferay DXP/Portal instance (7.4+) with Client Extensions enabled
- Admin access to Liferay

---

## 1. Install dependencies

```bash
npm install
```

---

## 2. Local development

Start the Vite dev server with hot-reload:

```bash
npm run dev
```

The app is served at `http://localhost:5173` by default.

---

## 3. Build

Compile and bundle the React app for production:

```bash
npm run build
```

Output lands in `build/static/`:
```
build/static/
├── css/index.css
└── js/index.js
```

---

## 4. Package

Create the Liferay Client Extension ZIP (`goblin-calculator.zip`) that bundles the built assets together with `client-extension.yaml`:

```bash
npm run zip
```

The ZIP is created in the project root and contains:
```
goblin-calculator.zip
├── client-extension.yaml
└── static/
    ├── css/index.css
    └── js/index.js
```

> Run `npm run build` before `npm run zip` — the zip script copies from `build/static/`.

---

## 5. Deploy to Liferay

> **Note:** Client extensions must **not** be dropped into the `/deploy` folder.
> The AutoDeployScanner will pick up the file but has no handler for client extensions —
> nothing further will happen. Use one of the options below instead.

### Option A — osgi/client-extensions folder (recommended)

Unzip directly into `$LIFERAY_HOME/osgi/client-extensions/`:

```bash
mkdir -p $LIFERAY_HOME/osgi/client-extensions/goblin-calculator
unzip goblin-calculator.zip -d $LIFERAY_HOME/osgi/client-extensions/goblin-calculator
```

Liferay watches this folder and hot-deploys automatically. Watch the server log for:
```
STARTED goblin-calculator_1.0.0
```

### Option B — Control Panel upload

1. Open **Control Panel → System → Client Extensions**.
2. Click the import button and upload `goblin-calculator.zip`.
3. Confirm the extension appears with status **Active**.

### Prerequisite: DXP fix pack level

Full client extension support requires **Liferay DXP 7.4 Update 92+**.
To verify all required bundles are active:

```bash
telnet localhost 11311
lb | grep "client.extension"
```

All listed bundles must show `ACTIVE` state.

---

## 6. Add the widget to a page

1. Navigate to a site page in Edit mode.
2. Open the widget panel and search for **Goblin Calculator** (under *Client Extensions* category).
3. Drag it onto the page and publish.

---

## Summary of npm scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start dev server with HMR |
| `build` | `npm run build` | Production build → `build/static/` |
| `zip` | `npm run zip` | Package build + YAML → `goblin-calculator.zip` |

Full workflow for a fresh deployment:

```bash
npm install
npm run build
npm run zip
unzip goblin-calculator.zip -d $LIFERAY_HOME/osgi/client-extensions/goblin-calculator
```