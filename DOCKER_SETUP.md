# Docker PostgreSQL Local Development Setup

Complete guide to running the jewelry e-commerce platform with Docker PostgreSQL and seeded data in ₹ (Indian Rupees).

## Prerequisites

- Docker & Docker Compose installed
- Bun package manager installed
- Git (for cloning/managing the repository)

## Quick Start

### 1. Start PostgreSQL Container

```bash
docker-compose up -d
```

This will:
- Pull PostgreSQL 16 Alpine image
- Create `jwellery-ecommerce-db` container
- Expose PostgreSQL on port 5432
- Create persistent volume `postgres_data`

### 2. Verify Container Running

```bash
docker ps
```

You should see:
```
CONTAINER ID   IMAGE                PORTS                    STATUS
xxxxx          postgres:16-alpine   0.0.0.0:5432->5432/tcp   Up
```

### 3. Setup Admin Database

```bash
cd apps/admin

# Push Prisma schema to database
bun run db:push

# Seed database with ₹ Rupees data
bun run db:seed
```

Expected output:
```
✓ Created Owner
✓ Created Categories
✓ Created Brands
✓ Created Design Products
✓ Created Additional Products
✓ Set Related Products
✓ Created Banners
✓ Created Payment Providers
✓ Created Author & Blogs
✓ Created Test Users
✓ Created Product Reviews
✓ Created Orders
✓ Created Discount Codes

🎉 Seed completed successfully!
📊 Created:
   - 28 Products
   - 15 Brands
   - 10 Categories
   - 5 Test Users
   - 5 Banners
   - 3 Blog Posts
   - 3 Discount Codes

💰 All prices are in ₹ (Indian Rupees)
```

### 4. Access Applications

- **Admin Dashboard**: http://localhost:8888
- **Storefront**: http://localhost:7777
- **Prisma Studio**: `cd apps/admin && bun run db:studio`

## Database Information

| Parameter | Value |
|-----------|-------|
| Host | localhost |
| Port | 5432 |
| Database | jwellery_ecommerce |
| User | postgres |
| Password | postgres |
| Connection String | `postgresql://postgres:postgres@localhost:5432/jwellery_ecommerce` |

## Seeded Data Summary

### Products (28 total)

**From Design (8 products)**:
1. The Alexandria Diamond Ring - ₹3,75,000
2. The Seraphina Sapphire Ring - ₹4,30,000
3. The Elara Vintage Ring - ₹3,15,000
4. The Orion Halo Ring - ₹5,05,000
5. The Lyra Solitaire Ring - ₹3,25,000
6. The Caspian Emerald Cut Ring - ₹6,20,000
7. The Nova Art Deco Ring - ₹3,98,000
8. The Aurelia Rose Gold Ring - ₹3,52,000

**Additional Products (20)**:
- Engagement Rings, Wedding Bands, Necklaces, Earrings, Bracelets, Pendants
- Price range: ₹35,000 - ₹6,00,000

### Brands (15)
- Tiffany & Co., Cartier, Bvlgari, Van Cleef & Arpels, Harry Winston
- Chopard, Graff, Piaget, De Beers, Mikimoto
- David Yurman, Tacori, Pandora, Swarovski, Alex and Ani

### Categories (10)
- Engagement Rings, Wedding Bands, Necklaces, Earrings, Bracelets
- Pendants, Gemstones, Luxury Watches, Fine Jewelry, Fashion Jewelry

### Test Users (5)
- Rahul Kumar (rahul@test.com)
- Priya Singh (priya@test.com)
- Amit Patel (amit@test.com)
- Sneha Reddy (sneha@test.com)
- Vikram Sharma (vikram@test.com)

All users have Indian addresses (Mumbai, Delhi, Bangalore, Hyderabad, Chennai, etc.)

### Other Data
- 30 Product Reviews (4-5 star ratings)
- 20 Orders (Processing, Shipped, Delivered, Cancelled)
- 3 Payment Providers (Razorpay, Paytm, Bank Transfer)
- 3 Discount Codes (WELCOME10, WEDDING25, FIRSTORDER)
- 5 Promotional Banners
- 3 Blog Posts (jewelry guides and tips)

## Useful Commands

### Container Management

```bash
# Start containers
docker-compose up -d

# Stop containers
docker-compose down

# View logs
docker-compose logs postgres

# Follow logs
docker-compose logs -f postgres
```

### Database Operations

```bash
cd apps/admin

# Open Prisma Studio (visual DB browser)
bun run db:studio

# Format Prisma schema
bun run db:format

# Generate Prisma client
bun run db:generate

# Reset database (delete all data)
bun run db:reset
```

### Reset & Reseed Database

```bash
# Complete reset
docker-compose down -v
docker-compose up -d

# Wait for health check (10s)
sleep 10

cd apps/admin
bun run db:push
bun run db:seed
```

### Connect to PostgreSQL CLI

```bash
docker exec -it jwellery-ecommerce-db psql -U postgres -d jwellery_ecommerce
```

Common SQL commands:
```sql
-- List tables
\dt

-- View products
SELECT id, title, price FROM "Product" LIMIT 5;

-- Count products by category
SELECT c.title, COUNT(p.id)
FROM "Category" c
LEFT JOIN "_CategoryToProduct" cp ON c.id = cp."A"
LEFT JOIN "Product" p ON cp."B" = p.id
GROUP BY c.title;

-- Exit
\q
```

## Troubleshooting

### Port 5432 already in use

```bash
# Check what's using the port
lsof -i :5432

# Either:
# 1. Stop that service
# 2. Change port in docker-compose.yml:
#    ports:
#      - "5433:5432"
#    And update DATABASE_URL to use port 5433
```

### Connection refused

```bash
# Wait for health check to pass
docker-compose logs postgres

# Should see: "database system is ready to accept connections"

# Check container health
docker ps
# STATUS should show "healthy"
```

### Seed fails with "unique constraint"

```bash
# Database already seeded. Reset it:
cd apps/admin
bun run db:reset
bun run db:seed
```

### Prisma schema out of sync

```bash
cd apps/admin
bun run db:push
bun run db:generate
```

## Development Workflow

### Typical Daily Workflow

```bash
# Morning: Start services
docker-compose up -d
cd apps/admin && bun run dev &
cd apps/storefront && bun run dev &

# Work on features...

# Evening: Stop services
docker-compose down
```

### Testing New Seed Data

```bash
# Modify apps/admin/prisma/seed.ts

# Reset and reseed
cd apps/admin
docker-compose down -v
docker-compose up -d
sleep 10
bun run db:push
bun run db:seed
```

### Switching Between Databases

**Local Docker (Development)**:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/jwellery_ecommerce"
```

**Neon/Production**:
```env
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"
```

Just update `.env` files and restart dev servers.

## Product Customization Options

All products include `customizationOptions` JSON:

```json
{
  "metalTypes": ["14k Yellow Gold", "14k White Gold", "18k Rose Gold", "Platinum"],
  "sizes": [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
  "engraving": true
}
```

This enables:
- Metal type selection in product detail page
- Ring size selection
- Custom engraving input

## Currency Format

All prices stored as `Float` in database (₹ rupees):
- Product prices: 10,000 - 10,00,000
- Orders/Payments: Sum of product prices + shipping (₹500)
- Discounts: Fixed amount in rupees

Display format: `₹{price.toLocaleString('en-IN')}`
Example: ₹3,75,000

## Next Steps

1. **Customize Seed Data**: Edit `apps/admin/prisma/seed.ts`
2. **Add More Products**: Extend `additionalProducts` array
3. **Configure Payment Providers**: Update payment provider settings
4. **Setup Email**: Configure SMTP for order notifications
5. **Deploy**: Use docker-compose for staging/production

## Production Deployment

For production, use separate docker-compose:

```yaml
# docker-compose.prod.yml
services:
  postgres:
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}  # Use secure password
    volumes:
      - /var/lib/postgresql/data  # Persistent volume
    restart: always
```

**Security**:
- Change default postgres password
- Enable SSL connections
- Use connection pooling (PgBouncer)
- Regular backups with pg_dump

## Support

For issues:
- Check logs: `docker-compose logs postgres`
- Verify .env files have correct DATABASE_URL
- Ensure Docker daemon is running
- Check Prisma schema is synced: `bun run db:push`
