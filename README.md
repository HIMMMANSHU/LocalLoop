# LocalLoop

Next.js + React + Tailwind + TypeScript frontend for a hyperlocal community app.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Included

- Marketing landing page
- Login and account creation flow with local demo session persistence
- Protected Next.js app routes with logout
- Local community feed with search and category filters
- Nearby businesses
- Group discovery and join interactions
- Trusted local services
- Functional create-post flow
- Responsive desktop, tablet, and mobile navigation
- Backend-ready structure with mock data/service layer in `services/localLoopClient.ts`
- Starter API route at `/api/health`

## Demo login

- Email: `hello@localloop.in`
- Password: `local123`

## Backend implementation path

The current app intentionally keeps auth and community data in `services/localLoopClient.ts` and `data/localData.ts`. When the backend is ready, replace those local storage functions with real API calls while keeping the React pages/components mostly unchanged.
