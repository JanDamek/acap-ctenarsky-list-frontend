# Čtenářský list – frontend (ACAP Úkol 4)

Aplikace běží na https://architektura-cloudovych-aplikaci.damek-soft.eu/ (frontend v Kubernetes, API `/book/*` a `/entry/*` na stejné adrese). Backend: https://github.com/JanDamek/acap-ctenarsky-list-backend

React 19 SPA (Vite, react-bootstrap, react-router). Talks to the backend commands `book/*` and `entry/*` (see backend repo `acap-ctenarsky-list-backend`).

Dev: `npm install && npm run dev` (proxies `/book`, `/entry` to `localhost:3000`). Build: `npm run build`.

Routes: `/` book list (state and genre filters with counts, sorting; filters kept in the URL: `?stav=&zanr=&sort=`) · `/kniha/new` · `/kniha/:id` detail with entries · `/kniha/:id/edit`.
Components: `App` → `BookList` | `BookDetail` (+ `EntryModal`) | `BookForm`; shared `Async`, `useAsync`, `api.js`.
