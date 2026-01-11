# ChatGPT Clone (scaffold)

Next.js + TypeScript + Tailwind scaffold with simple UI components and a Node API route.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

Files of interest

- `src/app/page.tsx` — simple chat UI that POSTs to `/api/chat`
- `src/app/api/chat/route.ts` — Node API route (placeholder echo)
- `src/components/ui/*` — lightweight Tailwind components (placeholders for shadcn/ui)

Next steps / integrations

- To integrate `shadcn/ui`, run the official setup: `npx shadcn-ui@latest init` and follow the prompts. Then replace the placeholder components in `src/components/ui` with the generated components.
- To add Vercel AI Elements UI, follow Vercel's docs for `@vercel/ai` or their UI kit — import components where needed and wire them into `src/app/page.tsx`.

OpenAI integration

- Create a `.env.local` file at the project root and add your API key (see `.env.local.example`):

```bash
cp .env.local.example .env.local
# then edit .env.local and set OPENAI_API_KEY
```

- The backend route at `src/app/api/chat/route.ts` will call the OpenAI Chat Completions API and return the assistant reply.

Development vs Production keys

- For convenience during development, the API will accept a client-provided key (via the `x-openai-api-key` request header or `apiKey` in the request body). In this repository the UI no longer exposes a local key input; prefer setting `OPENAI_API_KEY` in `.env.local` for local testing.
- For production, the server **will reject** any client-provided keys. You must set `OPENAI_API_KEY` on the server (Vercel/Netlify/GCP secret environment variable). The server-side env key takes precedence when present.

Security note: never store production API keys in the browser or commit them to source control. Use host-managed environment variables or secret managers for production deployments.

If you want, I can now:

- install dependencies for you
- run the dev server
- integrate `shadcn/ui` components automatically
