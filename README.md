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
