## Application architecture
- Keep the four public pages in separate TanStack leaf routes and the shared navigation/footer in the root shell, so every page has its own URL and metadata.
- Keep the quote assistant client-only with pure validation helpers and an explicitly simulated confirmation, because this demo must not send or persist requests.
- Keep media in `public/images/` and centralize reusable content and image references in the browser-safe module `src/lib/oasis.ts`.
- Deploy target is Vercel (Nitro `vercel` preset in `vite.config.ts`); public URL comes from `VITE_SITE_URL` or Vercel's production domain.
