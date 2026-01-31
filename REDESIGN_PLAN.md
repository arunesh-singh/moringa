# Storefront Redesign Plan - Stitch Homepage Design

## Project Context

**Objective**: Update storefront design to match stitch_homepage mockups while maintaining existing functionality

**Design Source**: `/stitch_homepage/` directory containing HTML mockups for:
- Homepage
- Product Listing Page
- Product Detail Page
- Shopping Cart
- Checkout Process
- About Us

## User Preferences

- **About Us page color**: Gold (#D4AF37) - distinct from main red theme
- **Scope**: Progressive update - all pages with new styling, keep existing functionality
- **Approach**: Hybrid - use stitch HTML as reference, rebuild with shadcn/ui components styled to match
- **Keep existing**: Blog section, Wishlist page, User profile pages (all updated with new styling)

---

## Design System Overview

### Color Palette

**Main Site Theme:**
- Primary: `#d41138` (Luxury Red)
- Background Light: `#f8f6f6` (Off-white)
- Background Dark: `#221014` (Dark Brown)
- Text Light: `#333333` / `#2D2D2D`
- Text Dark: `#FDFDFD`
- Accent Light: `#a17e5f` (Bronze)
- Accent Dark: `#c1a28a` (Tan)

**About Us Page Theme:**
- Primary: `#D4AF37` (Gold)
- Background Light: `#FDFBF6`
- Background Dark: `#1a1a1a`

### Typography

- **Display Font**: Manrope (400, 500, 600, 700, 800)
- **Serif Font**: Playfair Display (for accents, headings)
- **Icons**: Material Symbols Outlined

### Key Design Patterns

1. **Hero Sections**: Full-height background images with dark gradient overlays, centered content
2. **Product Grids**: Responsive (2-5 cols), varied aspect ratios (square, 3/4, 4/3)
3. **Cards**: Rounded corners (0.25-0.75rem), opacity borders, hover scale effects
4. **Buttons**: Primary solid, secondary outlined, rounded-lg, hover opacity-90
5. **Typography Hierarchy**:
   - Hero: text-4xl to text-7xl, font-black
   - Sections: text-3xl, font-bold
   - Body: text-sm to base
6. **Interactive States**: Scale transforms, opacity transitions, color changes

---

## Implementation Plan

### Phase 1: Design System Foundation

1. **Update `tailwind.config.js`** (storefront)
   - Add custom colors: luxury red, bronze, tan, gold, dark brown
   - Update font family: Manrope (sans), Playfair Display (serif)
   - Adjust border radius defaults
   - Add custom animations (scale, opacity)

2. **Update `globals.css`**
   - New CSS variables for color scheme
   - Gradient overlay utilities
   - Opacity background patterns
   - Material Symbols font import

3. **Add Google Fonts**
   - Manrope: weights 400, 500, 600, 700, 800
   - Playfair Display: weights 400, 600, 700
   - Material Symbols Outlined

### Phase 2: Reusable Components

Create new components in `apps/storefront/src/components/`:

4. **Hero Component** (`native/hero.tsx`)
   - Full-width background image
   - Dark gradient overlay
   - Centered content area
   - CTA buttons

5. **Enhanced ProductCard** (`native/product-card.tsx`)
   - Update existing with hover scale
   - Better image aspect ratios
   - Wishlist heart icon
   - Quick view option

6. **FilterSidebar** (`composites/filter-sidebar.tsx`)
   - Checkbox filters (gemstone, metal, collection)
   - Range slider for price
   - Apply/Clear buttons
   - Mobile drawer variant

7. **Breadcrumbs** (`ui/breadcrumbs.tsx`)
   - Navigation trail component
   - shadcn/ui style

8. **ImageGallery** (`native/image-gallery.tsx`)
   - Main image display
   - Thumbnail selector (side/bottom)
   - Zoom on hover/click
   - Navigation arrows

9. **ReviewSection** (`composites/review-section.tsx`)
   - Star rating display
   - Percentage bars
   - Individual review cards
   - Write review button

10. **TrustSignals** (`native/trust-signals.tsx`)
    - Icon + text components
    - Shipping, warranty, ethical sourcing
    - Reusable signal items

11. **OrderSummary** (`composites/order-summary.tsx`)
    - Sidebar component
    - Subtotal, tax, shipping calculation
    - Promo code input
    - Total display

12. **CustomizationOptions** (`composites/customization-options.tsx`)
    - Metal selection dropdown
    - Size selection
    - Engraving input
    - Preview updates

13. **Update Header** (`native/header.tsx`)
    - Enhanced search bar
    - Dropdown menus for categories
    - Wishlist/cart icons with counts
    - Sticky with backdrop blur

14. **Update Footer** (`native/footer.tsx`)
    - Newsletter signup
    - Better link organization
    - Social media icons
    - Trust badges

15. **Newsletter Component** (`native/newsletter.tsx`)
    - Email input
    - Subscribe button
    - API integration

### Phase 3: Page Updates

16. **Homepage** (`app/(store)/page.tsx`)
    - Hero section with background image
    - Featured collections grid (3-4 cards)
    - New arrivals carousel
    - Brand story section
    - Instagram feed section
    - Newsletter signup

17. **Product Listing** (`app/(store)/products/page.tsx`)
    - Breadcrumbs
    - Filter sidebar (desktop) / drawer (mobile)
    - Collection header cards
    - Product grid (masonry layout)
    - Sorting dropdown
    - Pagination
    - Applied filters chips

18. **Product Detail** (`app/(store)/products/[productId]/page.tsx`)
    - Image gallery (main + thumbnails)
    - Product title, price, rating
    - Customization options
    - Add to cart/wishlist buttons
    - Accordion for details (specs, shipping, returns)
    - Reviews section
    - Related products carousel

19. **Shopping Cart** (`app/(store)/cart/page.tsx`)
    - Cart items list with images
    - Quantity controls
    - Remove item button
    - Order summary sidebar
    - Trust signals
    - Continue shopping / Checkout CTAs
    - Empty cart state

20. **Checkout** (`app/(store)/checkout/page.tsx`)
    - Multi-step progress indicator (Shipping → Payment → Review)
    - Shipping address form
    - Payment method form
    - Order review summary
    - Sidebar with order summary
    - Trust signals

21. **About Us** (create `app/(store)/about/page.tsx`)
    - Hero section (gold theme)
    - Design philosophy section
    - Craftsmanship section with images
    - Ethical sourcing info
    - Founder bio section
    - CTA to shop or learn more

### Phase 4: Existing Pages Styling

22. **Blog Listing** (`app/(store)/blog/page.tsx`)
    - Update BlogCard component styling
    - Grid layout matching new design
    - Featured post hero
    - Category filters
    - Pagination

23. **Blog Detail** (`app/(store)/blog/[blogId]/page.tsx`)
    - Hero image with title overlay
    - Improved typography
    - Share buttons
    - Related posts

24. **Wishlist** (`app/(store)/wishlist/page.tsx`)
    - Grid layout matching product listing
    - Quick add to cart
    - Remove from wishlist
    - Empty state

25. **User Profile** (`app/(store)/profile/page.tsx`)
    - Enhanced form styling
    - Better layout
    - Avatar upload section

26. **Orders** (`app/(store)/profile/orders/page.tsx`)
    - Order cards with status
    - View details modal/page
    - Track order button

27. **Addresses** (`app/(store)/profile/addresses/page.tsx`)
    - Address cards
    - Add/edit address forms
    - Default address indicator

### Phase 5: Polish & Testing

28. **Responsive Testing**
    - Mobile (320px - 767px)
    - Tablet (768px - 1023px)
    - Desktop (1024px+)
    - Test all pages, components
    - Fix layout issues

29. **Animation Refinements**
    - Smooth hover transitions
    - Page load animations
    - Scroll animations (optional)
    - Loading states

30. **Accessibility Audit**
    - ARIA labels
    - Keyboard navigation
    - Focus states
    - Color contrast ratios
    - Screen reader testing

31. **Performance Optimization**
    - Image optimization (next/image)
    - Lazy loading
    - Code splitting
    - Bundle size analysis

---

## Key Differences from Current Design

| Aspect | Current | New (Stitch) |
|--------|---------|--------------|
| Colors | Neutral grayscale | Luxury red + bronze/tan |
| Fonts | Inter only | Manrope + Playfair Display |
| Heroes | None | Full-height with gradients |
| Product Grid | 4-column simple | 5-column masonry |
| Spacing | Tight | Generous, premium |
| Typography | Moderate | Bold (text-6xl+) |
| Feel | Utilitarian | Luxury positioning |

---

## Component Architecture

### New Component Structure

```
apps/storefront/src/components/
├── ui/                    # shadcn/ui components (enhanced)
│   ├── breadcrumbs.tsx
│   ├── ... (existing shadcn)
├── native/                # Custom components
│   ├── hero.tsx          [NEW]
│   ├── product-card.tsx  [UPDATED]
│   ├── header.tsx        [UPDATED]
│   ├── footer.tsx        [UPDATED]
│   ├── image-gallery.tsx [NEW]
│   ├── trust-signals.tsx [NEW]
│   ├── newsletter.tsx    [NEW]
│   └── ...
├── composites/            # Composite components
│   ├── filter-sidebar.tsx     [NEW]
│   ├── review-section.tsx     [NEW]
│   ├── order-summary.tsx      [NEW]
│   ├── customization-options.tsx [NEW]
│   └── ...
└── modals/               # Modal components
    └── ...
```

---

## Integration Notes

### Data Models (Prisma)
- Existing models should work: Product, Category, Brand, etc.
- May need to add fields:
  - Product: `customizationOptions` (JSON for metal/size/engraving)
  - Product: `relatedProductIds` (array)
  - Review model (if not exists)

### API Routes
- Existing routes should work for most functionality
- May need new endpoints:
  - `/api/products/related` - get related products
  - `/api/reviews` - product reviews CRUD
  - `/api/newsletter` - email subscription

### Assets
- Extract images from stitch_homepage `screen.png` files if needed
- Add placeholder images for hero sections
- Material Symbols icon integration

---

## Unresolved Questions

1. **Carousel library**: Replace current or enhance existing embla-carousel?
2. **Instagram feed**: Static images or Instagram API integration?
3. **Review system**: Build custom or integrate third-party (Yotpo, Judge.me)?
4. **Customization options**: Store in Product model as JSON or separate tables?
5. **Multi-step checkout**: Single page with tabs or separate routes?
6. **Image zoom**: Library (react-image-magnify) or custom?

---

## Timeline Estimate (Rough)

- **Phase 1** (Foundation): 1-2 days
- **Phase 2** (Components): 3-5 days
- **Phase 3** (Pages): 5-7 days
- **Phase 4** (Existing): 2-3 days
- **Phase 5** (Polish): 2-3 days

**Total**: 13-20 days (depends on complexity, testing)

---

## Success Criteria

- [ ] All 6 stitch pages implemented and styled correctly
- [ ] Existing pages (blog, wishlist, profile) updated to match design system
- [ ] Responsive on mobile, tablet, desktop
- [ ] All interactions working (filters, cart, checkout, customization)
- [ ] Performance metrics maintained or improved
- [ ] Accessibility standards met (WCAG 2.1 AA)
- [ ] Design consistency across all pages
