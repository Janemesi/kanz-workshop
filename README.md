# Kanz Bakery

A sample bakery website showcasing store locations and allowing users to log in. 
Built on Replit, with an in-progress integration with a Replit-based service provider.

🔗 **Live demo:** https://bakery-hub--janemesistudies.replit.app/
*(Note: Replit demo links may expire after periods of inactivity if this link is dead, run the app from source using the steps below.)*

## Screenshots
![Kanz Bakery homepage (English)](./kanzbakery.png)
![Kanz Bakery homepage (Swahili)](./swkanzbakery.png)

## About
A sample bakery site featuring artisan breads, pastries, and cakes, with a store 
location discovery and user authentication.

## Tech Stack

**Frontend** (`artifacts/kanz-bakery`)
- React + Vite
- TypeScript
- shadcn/ui (Radix UI primitives) + Tailwind CSS
- Wouter (routing)
- TanStack Query (data fetching)
- React Hook Form + Zod (forms/validation)
- Leaflet / react-leaflet (store locator map)
- Custom English/Swahili language toggle

**Backend** (`artifacts/api-server`)
- Node.js + Express
- Pino (structured logging)
- cors, cookie-parser
- openid-client (OIDC auth flow)

**Database**
- Drizzle ORM

**Auth**
- OIDC via Replit Auth: login/logout, session persistence via secure httpOnly cookies

**Storage**
- Replit App Storage

**Integrations**
- @replit/connectors-sdk: powering an in-progress integration with an external service provider

**Tooling**
- pnpm workspaces (monorepo)
- Prettier

## Features
- 🍞 Menu browsing and ordering flow
- 📍 Store locations: interactive map showing nearby bakery outlets
- 🔐 User authentication (sign in / sign out, persistent sessions)
- 🌍 Multilingual support (English / Swahili) with persistent language preference
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🔄 *In progress:* integration with an external service provider (also built on Replit)

## Project Structure

- `artifacts/api-server/` — Express backend (auth, API routes)
- `artifacts/kanz-bakery/` — React frontend (main app)
- `artifacts/mockup-sandbox/` — experimental/prototype work
- `lib/api-client-react/` — shared frontend API client
- `lib/api-spec/` — API specification
- `lib/api-zod/` — shared Zod schemas
- `lib/db/` — database layer (Drizzle)
- `lib/replit-auth-web/` — Replit auth integration package
- `scripts/` — build/setup scripts (includes a post-merge hook)
- `attached_assets/generated_images/` — product photography used across the site

## Running locally
1. Clone the repo
2. `pnpm install`
3. Set required environment variables (see Replit Secrets for reference — do not commit real values)
4. `pnpm run build && pnpm run start` (backend) — see individual `package.json` scripts in `artifacts/api-server` and `artifacts/kanz-bakery` for dev workflows
