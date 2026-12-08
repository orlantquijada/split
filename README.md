# split

Split a receipt with friends. Upload a photo of the receipt. Gemini reads the items and prices. Assign each item to the people who shared it, and split shows what everyone owes.

Built with Next.js 16, the AI SDK with Google Gemini (`gemini-3.5-flash-lite`), Drizzle on Turso (libSQL), and UploadThing for image uploads.

## Environment variables

| Name | What it's for |
| --- | --- |
| `PASSWORD` | The password that unlocks the app. |
| `SECRET` | Encrypts the session cookie. Must be at least 32 characters. |
| `GEMINI_API_KEY` | Reads receipts with Gemini. |
| `UPLOADTHING_TOKEN` | Uploads receipt images. |
| `DATABASE_URL` | The libSQL database URL. Use `file:local.db` in development. |
| `TURSO_AUTH_TOKEN` | Turso auth token. Used outside development only. |

## Run locally

1. Install dependencies:

   ```bash
   bun install
   ```

2. Pull the env vars from Vercel. The repo must be linked to the Vercel project first (`vercel link`).

   ```bash
   vercel env pull .env.local
   ```

3. In `.env.local`, set `DATABASE_URL="file:local.db"`. This keeps your test data out of production. In development, the app connects without `TURSO_AUTH_TOKEN`, so it can't reach the remote database anyway.

4. Create the local database:

   ```bash
   DATABASE_URL=file:local.db bun run db:migrate
   ```

   `drizzle.config.ts` reads `.env`, not `.env.local`, so pass `DATABASE_URL` inline.

5. Start the dev server and open http://localhost:3000:

   ```bash
   bun dev
   ```

## Scripts

- `bun dev`: start the dev server.
- `bun run build`: build for production.
- `bun run db:generate`: generate a migration after you change `src/db/schema.ts`.
- `bun run db:migrate`: apply migrations.
- `bun run db:studio`: browse the database in Drizzle Studio.

## Change the Gemini model

The model ID lives in `getReceiptData` in `src/actions.ts`. See Google's [model list](https://ai.google.dev/gemini-api/docs/models) for current IDs. Pick a Stable model: experimental and preview models get shut down without much notice.

## Deploy

The app deploys to Vercel. Pushes to `main` go to production.
