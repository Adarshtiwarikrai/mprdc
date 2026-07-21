# MPRDC — ARS & TMC (React)

Modern React (Vite) rebuild of the Madhya Pradesh Road Development Corporation Ltd. **Accident Response System and Traffic Management Centre**. All roles, pages and workflows from the original platform are preserved, redesigned with a contemporary product UI.

## Design

- Dark-navy sidebar navigation grouped into Operations / Monitoring / Communication / Administration
- Design-token based system (CSS variables): Inter typography, cards, soft shadows, rounded corners
- Status badges, KPI stat cards, segmented controls, pill tabs, empty states
- Draggable floating tool windows (Telephony dialer, SMS/Email inbox + compose, Scratch Pad, Search Contact, Video Stream)
- Clean SVG map of Madhya Pradesh with search overlay, zoom controls and legend chips
- Animated confirm dialogs, hover states and micro-transitions throughout

## Performance

- Route-level code splitting (`React.lazy` + `Suspense`) — each page ships as its own chunk
- No chart or UI libraries: all charts are hand-built SVG, total JS ~70 KB gzipped
- Memoized chart/map generation

## Run

```bash
cd mprdc-react
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
```

## Roles (5)

| Role | Landing | Access |
|---|---|---|
| Admin | Manage tiles | Master data + communication tools, map, POI |
| Supervisor | Log Incident | Full operations suite (14 tools) |
| Dispatcher | Log Incident | Full operations suite (14 tools) |
| Calltaker | Log Incident | Incident logging + communication tools |
| Dashboard Viewer | Public dashboards | ARS Incidents / Call Center / EDI Toll tabs |

Pick a role card on the login screen, or switch live from the Role dropdown in the top bar.

## Structure

```
src/
  main.jsx                 Lazy-loaded routes (HashRouter)
  index.css                Design system (tokens, shell, cards, tables, forms, windows, dashboard)
  data.js                  Mock data module
  icons.js                 SVG icon set
  pages/
    Login.jsx              Role-card sign in
    Console.jsx            Sidebar + topbar shell, view routing, window manager
    Dashboard.jsx          Tabbed dashboards with KPI cards and SVG charts
  components/
    MPMap.jsx              Madhya Pradesh SVG road map + legend
    FloatingWindow.jsx     Draggable / minimizable window
    ConfirmDialog.jsx      Modal confirm
    windows.jsx            Telephony, SMS, Email, Scratch Pad, Search Contact, Video Stream
    views.jsx              Log Incident, Incidents, Monitor Vehicle/Activity, Toll Plaza, POI, Admin
    useBodyClass.js        Per-page body class helper
```
