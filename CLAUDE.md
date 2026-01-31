# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

Monorepo with 2 Next.js apps deployed independently:
- `apps/storefront` - Customer store (port 7777), Next.js 16, React 19
- `apps/admin` - Admin dashboard (port 8888), Next.js 14, React 18
- `packages/` - Shared utilities (mail, sms, regex, rng, slugify, oauth, zarinpal)

## Commands

```bash
# Root
bun install

# From app directories (apps/storefront or apps/admin)
bun run dev            # Start dev server
bun run build          # Production build
bun run lint           # ESLint

# Database (from app directory)
bun run db:push        # Push schema changes
bun run db:generate    # Generate Prisma client (run after schema changes)
bun run db:studio      # Open Prisma Studio
bun run db:seed        # Seed database (admin only)
bun run db:format      # Format schema (run before db:push)
bun run db:reset       # Reset DB (destructive)

# Docker
docker-compose up -d   # Start PostgreSQL (postgres:17-alpine on 5432)
```

## Architecture

### Auth Flow
- JWT (jose lib) in httpOnly cookies, verified in `middleware.ts`
- Middleware sets `X-USER-ID` header for API routes
- API routes: `req.headers.get('X-USER-ID')` to get authenticated user
- Admin middleware protects all routes except `/api/auth` and `/login`
- Storefront has NO middleware - auth handled per-route in hooks

### Database
- PostgreSQL via Prisma ORM
- Both apps share identical schema: `apps/*/prisma/schema.prisma`
- Key models: User, Product, Order, Payment, Cart, Category, Brand, Banner

### API Pattern
```typescript
const userId = req.headers.get('X-USER-ID')
```
- RESTful: `[resourceId]/route.ts` for single resource ops
- Storefront: `/api/auth`, `/api/cart`, `/api/orders`, `/api/wishlist`, `/api/products`, `/api/payments`
- Admin: `/api/products`, `/api/brands`, `/api/banners`, `/api/categories`

### State Management (Storefront)
- Zustand store: `src/store/index.ts` combines slices (auth, cart, user, wishlist, gems)
- Persists cart for guests, recommendations, formInput to localStorage
- Auto-syncs on auth state changes (login triggers fetchUser, fetchWishlist, startCartSync)
- Hooks: `useAuth`, `useCart`, `useUser`, `useWishlist` in `src/hooks/`
- SWR for server state/data fetching

### Payments (Easebuzz)
- See `EASEBUZZ_INTEGRATION_REFERENCE.md` for hash generation, callbacks, webhooks
- Hash sequence for initiation: `key|txnid|amount|productinfo|firstname|email|udf1-10|salt`
- Hash verification (callback): REVERSE sequence starting with salt
- Always return HTTP 200 to Easebuzz webhooks

### Key Libs
- `src/lib/jwt.ts` - jose JWT sign/verify
- `src/lib/prisma.ts` - Prisma singleton (prevents connection leaks in dev)
- `src/lib/utils.ts` - cn(), getErrorResponse()

### Components
- shadcn/ui in `src/components/ui/`
- Custom: `native/`, `composites/`, `modals/`, `features/`, `animations/`

## Code Style
- Prettier: tabWidth 3, no semi, single quotes
- Import sorting: `@trivago/prettier-plugin-sort-imports`
- Tailwind sorting: `prettier-plugin-tailwindcss`

## Env Variables
Each app needs own `.env`:
- `DATABASE_URL` - PostgreSQL connection
- `JWT_SECRET_KEY` - JWT signing
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` - Image uploads
- `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` - (admin only)
- `MAIL_SMTP_*` - Email
- `EASEBUZZ_MERCHANT_KEY`, `EASEBUZZ_SALT`, `EASEBUZZ_BASE_URL` - (storefront)

## Troubleshooting

### Prisma P2022 ("column not available")
`bun run db:generate`

### Schema changes not reflecting
`bun run db:format && bun run db:push && bun run db:generate`

## Deploy
Vercel: Root Directory = `apps/admin` or `apps/storefront`, separate env vars
