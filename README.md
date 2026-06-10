![CI](https://github.com/SeriesSphere/seriessphere/actions/workflows/ci.yml/badge.svg)

# SeriesSphere

A React web app for discovering and tracking anime series. Browse trending shows, search by title, view details with trailers, and maintain a personal watchlist — backed by Firebase auth and a real-time database.

## Features

- Browse trending anime on load, search by title
- Anime detail pages — synopsis, stats, episode count, ratings, and embedded YouTube trailer
- Sign up / sign in via Firebase Authentication
- Personal watchlist with watch status, personal rating, sorting, and inline editing
- Data persisted to Firebase Realtime Database per user

## Architecture

Follows the **Model-View-Presenter (MVP)** pattern. Models (`AnimeModel`, `UserModel`) hold state and use the Observer pattern to notify components. Presenters wire models to views and handle API calls. Views are pure presentational components.

## Tech Stack

| | |
|---|---|
| UI | React 18, React Bootstrap 5 |
| Auth & DB | Firebase 10 (Authentication + Realtime Database) |
| Anime data | [Kitsu API](https://kitsu.docs.apiary.io/) |
| Notifications | React Toastify |
| CI | GitHub Actions |

## Getting Started

**Requirements:** Node.js 22+, npm 10+, a Firebase project with Email/Password Auth and Realtime Database enabled.

```bash
git clone https://github.com/SeriesSphere/seriessphere.git
cd seriessphere
npm install
```

Create `src/js/firebaseConfig.js` with your Firebase project credentials, then:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
|---|---|
| `npm start` | Dev server with hot reload |
| `npm test` | Run tests |
| `npm run build` | Production build |

## License

[MIT](LICENSE)
