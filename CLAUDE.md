# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

**Beatbot** is a Next.js 16 frontend for a music track generation service. It proxies all data operations to an external FastAPI backend.

### Request Flow

```
Browser → Next.js App → /app/api/* (proxy routes) → FastAPI backend (API_URL)
```

- `NEXT_PUBLIC_API_URL` — used by client-side code, defaults to `/api` (routes through Next.js proxy)
- `API_URL` — server-side only, points to the FastAPI backend (e.g., `https://fastapi-production-bf27.up.railway.app/`)

### Key Directories

- `app/` — Next.js App Router pages and API proxy routes
  - `app/api/tracks/` — proxy route for track CRUD operations
  - `app/api/tracks/[trackId]/` — proxy route for individual track operations
  - `app/_components/` — server components used within app routes
- `components/` — shared UI components (Shadcn/ui + custom)
- `lib/api/tracks.ts` — typed API client wrapping all track endpoints

### Track Data Model

```typescript
interface Track {
  id: number;
  title: string | null;
  prompt: string | null;
  mp3_url: string | null;
  base64_data: string | null;
  status: string;
  failure_reason: string | null;
  blob_url: string | null;
  created_at: string;
}
```

### UI Stack

- **Shadcn/ui** components in `components/ui/` — configured via `components.json` (style: "radix-nova")
- **Tailwind CSS v4** with OKLCH color tokens defined in `app/globals.css`
- **Lottie React** for animations (`app/_components/Lottie.tsx`)

### Known Issues

- `components/MusicForm.tsx` has a stray `c` character at the end of the file (incomplete code)
- API URL default is inconsistent between the two proxy routes (`http://localhost:3000` vs `http://localhost:8000`) — both should fall back to `API_URL`
