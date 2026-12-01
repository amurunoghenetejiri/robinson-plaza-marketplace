# Robinson Plaza — Phase 1 storefront

Recreate the customer-facing Robinson Plaza marketplace in the existing project, following the uploaded desktop and mobile references. Keep the work frontend-only and leave existing backend and project configuration untouched.

## What shoppers get
- A responsive marketplace homepage with branded header, location, search, green navigation, promotional carousel, category shortcuts, top-rated stores, and multi-store trending products.
- Reusable product, store, category, price, rating, and navigation elements backed by one realistic sample catalogue spanning several verified stores.
- Working product search, search suggestions/history, sorting and filters; interactive cart and wishlist; category and discovery links; mobile bottom navigation.
- Customer pages for stores, products, category/condition collections, sales and discovery shelves, and Robinson Plaza information/help/policy pages.
- A consistent footer and distinct page metadata; no database, checkout processing, seller dashboard, or backend changes in Phase 1.

## Visual direction
Use the supplied screenshots as the authority: white/light-grey surfaces, deep and bright greens, compact premium marketplace typography, thin borders, subtle shadows, dense desktop storefront rows, and a two-column mobile product grid. The images are references, not page backgrounds. No standalone logo file is present, so use a simple shopping-bag mark with the supplied brand name rather than inventing a different brand.

## Technical approach
Keep TanStack Start, React, TypeScript, Tailwind v4, and the existing dependencies. Build reusable frontend components and a central sample product/store/category data module; use file-based routes and typed TanStack links for the requested pages. Use local component state for demo cart, wishlist, and search interactions, with no persistence service. Define visual tokens in `src/styles.css`; add route-specific SEO/social metadata and test routing plus core search/filter/cart behavior.
