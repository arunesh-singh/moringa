# Jewelry E-Commerce Platform

<div align="center">
<h3>Full-Stack Jewelry E-Commerce Solution</h3>
<p>Built with TypeScript, Next.js, Prisma ORM, and TailwindCSS</p>
</div>

## 👋 Introduction

Modern jewelry e-commerce platform with dedicated storefront and admin panel. Manage jewelry collections, orders, and customer experiences with a powerful full-stack solution.

## 🥂 Features

- [x] [**Next.js 14**](https://nextjs.org) App Router and React Server Components
- [x] Custom dynamic `Sitemap.xml` generation
- [x] Admin dashboard for jewelry products, orders, and payments
- [x] Image uploads using `next-cloudinary` (perfect for jewelry photography)
- [x] Authentication with `middleware.ts` and `httpOnly` cookies
- [x] Customer storefront with products, categories, and collections
- [x] Blog functionality powered by **MDX** templates
- [x] Email verification and invoices using [react-email](https://github.com/sesto-dev/react-email-tailwind-templates)
- [x] [**TailwindCSS**](https://tailwindcss.com/) for utility-first CSS
- [x] UI built with [**Radix**](https://www.radix-ui.com/) and [**shadcn/ui**](https://ui.shadcn.com/)
- [x] Type-Validation with **Zod**
- [x] [**Next Metadata API**](https://nextjs.org/docs/api-reference/metadata) for SEO handling
- [ ] i18n implementations (planned)

## 📁 Project Structure

Monorepo with 2 Next.js apps deployed independently:

- **`apps/storefront`** - Customer-facing jewelry store (port 7777)
- **`apps/admin`** - Admin dashboard for managing inventory and orders (port 8888)
- **`packages/`** - Shared utilities (mail, sms, regex, oauth, payment gateways)

## 🔐 Authentication

JWT tokens stored in httpOnly cookies, verified in `middleware.ts`. Protects `/profile/*` and `/api/*` routes (except `/api/auth`). Supports both cookie and Bearer token auth.

## 👁‍🗨 Environment Variables

Environment variables stored in `.env` files. Copy `.env.example` to `.env` in each app directory:

```bash
cp apps/storefront/.env.example apps/storefront/.env
cp apps/admin/.env.example apps/admin/.env
```

**Never commit `.env` to source control.**

[Read more about environment variables](https://nextjs.org/docs/basic-features/environment-variables)

## 🏃‍♂️ Getting Started

### Setup

```bash
# Install dependencies
bun install

# Setup environment variables
cp apps/storefront/.env.example apps/storefront/.env
cp apps/admin/.env.example apps/admin/.env
```

### Database (Prisma)

```bash
# From app directories (apps/storefront or apps/admin)
bun run db:push        # Push schema changes
bun run db:generate    # Generate Prisma client
bun run db:studio      # Open Prisma Studio
bun run db:seed        # Seed database
```

### Development

```bash
# From app directories
bun run dev            # Start dev server
bun run build          # Production build
bun run start          # Production server
bun run lint           # Run ESLint
```

## 🔑 Database

Uses PostgreSQL via Prisma ORM. Each app has its own `prisma/schema.prisma`.

[Supabase](https://www.prisma.io/docs/guides/database/supabase) recommended for hosted PostgreSQL. Set `DATABASE_URL` in `.env`.

### Schema Changes

```bash
# From app directory
bun run db:format      # Format schema
bun run db:push        # Apply changes
```

## 🛸 Deployment

Deploy apps separately (e.g., on Vercel):

1. Create 2 separate apps
2. Set Root Directory:
   - Admin: `apps/admin`
   - Storefront: `apps/storefront`
3. Configure environment variables for each app

Each app needs own `.env` with `DATABASE_URL`, JWT secrets, etc.

## 🔧 Tech Stack

- Next.js 14 (App Router, RSC)
- TypeScript
- Prisma ORM (PostgreSQL)
- TailwindCSS
- Radix UI / shadcn/ui
- React Hook Form + Zod
- next-cloudinary
- jose (JWT)
- React Email
- SWR (storefront data fetching)
- Zustand (admin state)

## 📄 License

MIT License - free to use and modify. See [LICENSE](./LICENSE) for details.

---

Built by [Arunesh Singh](https://github.com/arunesh-singh)
