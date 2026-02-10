# Cloudflare Workers Chat Demo

A production-ready full-stack chat application built on Cloudflare Workers. Features a React frontend with shadcn/ui, powered by a Hono-based Worker API using Durable Objects for persistent storage of users, chat boards, and messages. Includes indexed listing, pagination, CRUD operations, and seed data for quick demos.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/meta-lattice-distributed-registry2)

## ✨ Key Features

- **Durable Objects for Entities**: One DO per user/chatboard with automatic indexing for efficient listing/pagination.
- **Real-time Chat Storage**: Messages stored directly in chat entities with optimistic mutations.
- **Type-Safe API**: Shared TypeScript types between frontend and worker.
- **Modern React Stack**: Vite + React 18 + TanStack Query + shadcn/ui + Tailwind CSS.
- **Production Optimized**: Hot reload, TypeScript strict mode, Tailwind JIT, Cloudflare deployment-ready.
- **API-First**: RESTful endpoints for users (`/api/users`), chats (`/api/chats`), messages (`/api/chats/:id/messages`).
- **Seed Data**: Mock users, chats, and messages auto-populate on first API call.

## 🛠️ Technology Stack

- **Backend**: Cloudflare Workers, Durable Objects, Hono
- **Frontend**: React 18, Vite, TypeScript, TanStack Query
- **UI**: shadcn/ui, Tailwind CSS, Lucide React icons, Sonner toasts
- **State/Data**: React Query for caching/mutations, Immer for immutable updates
- **Dev Tools**: Bun (package manager), ESLint, Wrangler
- **Other**: Framer Motion, Zod validation, UUIDs

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/) installed
- [Cloudflare Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-update/) (`bunx wrangler@latest`)

### Installation
```bash
bun install
```

### Development
```bash
# Start dev server (frontend + worker proxy)
bun dev

# In another terminal, generate types from worker
bun run cf-typegen
```

Open [http://localhost:3000](http://localhost:3000) (or your configured `PORT`).

### Build for Production
```bash
bun run build
```

## 📚 Usage

### API Endpoints
All endpoints under `/api/`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | List users (supports `?cursor` & `?limit`) |
| `POST` | `/api/users` | Create user `{ name: string }` |
| `DELETE` | `/api/users/:id` | Delete user |
| `POST` | `/api/users/deleteMany` | Bulk delete `{ ids: string[] }` |
| `GET` | `/api/chats` | List chats (supports `?cursor` & `?limit`) |
| `POST` | `/api/chats` | Create chat `{ title: string }` |
| `GET` | `/api/chats/:chatId/messages` | List messages |
| `POST` | `/api/chats/:chatId/messages` | Send message `{ userId: string, text: string }` |

### Frontend Customization
- Replace `src/pages/HomePage.tsx` with your app.
- Use `src/lib/api-client.ts` for type-safe API calls.
- Leverage shadcn/ui components in `src/components/ui/`.
- Theme toggle and error boundaries pre-configured.

### Worker Customization
- Add routes in `worker/user-routes.ts` (auto-loaded).
- Extend entities in `worker/entities.ts` using `IndexedEntity`.
- Core utils (`worker/core-utils.ts`) handle DO storage/indexing – **do not modify**.

## ☁️ Deployment

1. **Login to Cloudflare**:
   ```bash
   bunx wrangler@latest login
   ```

2. **Configure** (optional):
   Edit `wrangler.jsonc` for custom bindings/migrations.

3. **Deploy**:
   ```bash
   bun run deploy
   ```

Your app deploys to `https://your-project.your-subdomain.workers.dev`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/meta-lattice-distributed-registry2)

## 🔍 Project Structure

```
├── shared/           # Shared types & mock data
├── src/              # React frontend (Vite)
│   ├── components/   # UI components (shadcn/ui + custom)
│   ├── hooks/        # Custom hooks
│   ├── lib/          # Utilities (API client, utils)
│   └── pages/        # App pages
├── worker/           # Cloudflare Worker
│   ├── core-utils.ts # DO entity base (DO NOT MODIFY)
│   ├── entities.ts   # User/Chat entities
│   ├── index.ts      # Router (DO NOT MODIFY)
│   └── user-routes.ts # Your API routes
└── ...              # Configs (tsconfig, vite, tailwind, wrangler)
```

## 🤝 Contributing

1. Fork & clone.
2. `bun install`.
3. `bun dev` for local dev.
4. Add features/PRs to `user-routes.ts`/`entities.ts`/`src/pages/`.
5. Follow TypeScript strict mode & ESLint.

## 📄 License

MIT – see [LICENSE](LICENSE) (or add one).