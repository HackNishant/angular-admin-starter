# angular-admin-starter

Small Angular + TypeScript admin shell I put together as a starting point for internal dashboards. It was originally inspired by the kind of admin work and UI reuse you end up doing on early frontend projects: the same header and sidebar, a few list screens, and a settings page nobody reads until something breaks.

This is not a design system and not a production framework. It is a practical layout with routing, a table, a form, and a couple of shared UI bits so you can fork it and grow from there.

## Overview

Angular 15, SCSS, mock services only. The “Users” screen fakes a short network delay so a simple loading state is visible. “Archived” is an empty list on purpose so the empty state component has something to show.

## Features

- Admin layout: header, collapsible sidebar on small screens, main content area
- Dashboard home with static summary cards and an empty “recent activity” panel
- Users table with Active / Archived tabs (mock data + loading + empty state)
- Settings form (template-driven `ngModel`, no backend)
- Shared `Loading` and `EmptyState` components
- Straightforward `src/app` layout: `layout/`, `features/`, `shared/`, `models/`

## Project structure

```
src/app/
  app.module.ts              single module wiring
  app-routing.module.ts      /admin/* child routes
  layout/admin-layout/     shell chrome
  features/dashboard|users|settings/
  shared/components/       loading, empty-state
  models/                  small TS interfaces
docs/
  architecture.mmd         high-level diagram (Mermaid)
```

## Running locally

Requirements: Node.js LTS and npm.

```bash
npm install
npm start
```

Then open the URL the CLI prints (usually `http://localhost:4200/`). You should land on `/admin/dashboard`.

```bash
npm run build
```

Build output goes to `dist/angular-admin-starter/`.

## Notes

- Data lives in `UsersService` as in-memory arrays. Swap that for HTTP calls when you have an API.
- There is no auth guard or role model; adding those would be the next step if this ever touched a real network.
- `.env.example` is only a placeholder for future convention — Angular apps typically use `environment.ts` for build-time config.

## Possible improvements

- HTTP interceptor for errors and a single toast pattern
- Lazy-loaded feature modules once the app grows
- Proper table sorting / filtering when requirements settle
- Replace the mobile “Menu” label with an icon if your design calls for it
