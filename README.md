# Reader list - frontend

The application runs at https://architektura-cloudovych-aplikaci.damek-soft.eu/ (frontend in Kubernetes, the API `/book/*` and `/entry/*` on the same address). Backend: https://github.com/JanDamek/acap-ctenarsky-list-backend

React 19 SPA (Vite, react-bootstrap, react-router). Talks to the backend commands `book/*` and `entry/*` (see the backend repository). The user interface is in Czech (`html lang="cs"`); all UI texts are kept in one place: `src/texts.js`, `src/constants.js` (states, genres, sorting) and `src/errors.js` (error messages, field labels).

Dev: `npm install && npm run dev` (proxies `/book/*`, `/entry/*` to `localhost:3000`). Build: `npm run build`.

Routes: `/` book list (state and genre filters with counts, sorting; filters kept in the URL: `?state=&genre=&sort=`) · `/books/new` · `/books/:id` detail with entries · `/books/:id/edit`. The routes use the plural `/books` so that they do not collide with the API prefix `/book` on the shared host.
Components: `App` → `BookList` | `BookDetail` (+ `EntryModal`) | `BookForm`; shared `Async`, `BookCover`, `useAsync`, `api.js`.
