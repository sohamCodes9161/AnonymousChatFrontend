# Anonymous Chat — Frontend

![CI](https://github.com/sohamCodes9161/AnonymousChatFrontend/actions/workflows/ci.yml/badge.svg)

React web client for a social chat app with a privacy-first **Incognito mode**.

**Live app:** https://anonymous-chat-frontend-inky.vercel.app/ · **Backend repo:** [AnonymousChatBackend](https://github.com/sohamCodes9161/AnonymousChatBackend)

## Features

- Real-time direct and group chats: typing indicators, read receipts, online presence, reactions, replies, edit and delete, forwarding, `@mentions`
- Text, emoji, GIFs (GIPHY), images and voice notes
- **Incognito mode** with a clear banner, grace-period countdown and automatic cleanup of temporary messages
- Friends: search, requests, block / unblock
- Search inside a chat and across all chats; unread badges and tab-title counts
- In-app notification banners, desktop alerts and a notification bell
- Per-chat themes (wallpaper and bubble colour), light / dark mode
- Settings: profile and avatar, privacy, notification preferences, account deletion

## Tech stack

React 18 · Vite · React Router · TanStack Query v5 · Zustand · Tailwind CSS · Socket.IO client · Vitest + Testing Library

## How it's built

- **TanStack Query is the source of truth for server data.** Socket events write directly into the query cache (new messages, reactions, read state, presence), so the UI updates without refetching.
- **Zustand holds only ephemeral UI state** — toasts, confirm dialog, typing, connection, per-chat theme.
- **Session handling.** The access token lives in memory; the refresh token is an httpOnly cookie. Login and refresh go through a small Vercel serverless proxy (`api/auth.js`) so the cookie is first-party to the app's domain.
- **Design tokens.** Colours, shadows and radii are CSS variables (`src/theme/tokens.css`), giving consistent light and dark themes and per-chat wallpapers.
- **Feature folders.** Each feature (`auth`, `chats`, `friends`, `groups`, `incognito`, `notifications`, `settings`) owns its components and hooks.

## Getting started

**Prerequisites:** Node.js 20+ and a running instance of the backend.

```bash
git clone https://github.com/sohamCodes9161/AnonymousChatFrontend.git
cd AnonymousChatFrontend
npm install
cp .env.example .env     # point it at your backend
npm run dev              # http://localhost:5173
```

### Environment variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API root, e.g. `http://localhost:3000/api/v1` |
| `VITE_SOCKET_URL` | Backend origin for Socket.IO, e.g. `http://localhost:3000` |
| `VITE_AUTH_API_URL` | Optional. Auth API root; defaults to `/api/v1` in production (via the Vercel proxy) and to `VITE_API_URL` in development |
| `VITE_GIPHY_API_KEY` | GIPHY API key (needed for the GIF picker) — get one at developers.giphy.com |

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run the test suite |

## Testing

Unit tests cover helpers and stores (mention parsing, message previews, JWT decoding, theme resolution, toasts); component tests use Testing Library against the real components. CI runs the tests and a production build on every push and pull request — see `.github/workflows/ci.yml` and `TESTING.md`.

## Deployment

Deployed on **Vercel**. `vercel.json` rewrites `/api/v1/auth/*` to the serverless proxy and every other path to `index.html` for client-side routing. Set the environment variables above in the Vercel project settings.
