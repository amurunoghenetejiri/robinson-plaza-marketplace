# Robinson Plaza

Phase 1 (done): Robinson Plaza marketplace shell, customer catalogue, discovery, stores and information pages.

## Current request — Live seller workspace
- [ ] Replace demo dashboard, product list, add-product flow, and store settings with owner-scoped Cloud data.
- [ ] Secure shop/product/settings access and image uploads with authenticated ownership rules.
- [ ] Refresh the seller interface in the Robinson Plaza brand and verify desktop/mobile product and settings flows.
- [ ] Link an owner account to a store only after the user confirms the store and verifies the account.

## Current request — Cloud marketplace accounts, data and seller tools
- [ ] Confirm Cloud is healthy and inspect existing tables, routes, auth UI and design tokens.
- [ ] Add profile, protected role, store, product, seller application, customer order and order-item data with RLS.
- [ ] Add public marketplace image storage with owner/admin-only uploads and edits.
- [ ] Seed 20 clearly identified sample gadget shops and 50 linked products without fabricating owner accounts or contact details.
- [ ] Add customer registration, login and account flows; default new accounts to customer.
- [ ] Build role-aware store-owner tools and connect catalogue/store pages to Cloud data while preserving the shared catalogue fallback.
- [ ] Assign administrator access to the confirmed Gmail account only after it exists and is verified; never collect or store a password in chat.
- [ ] Polish the existing branded pages, add focused access tests, verify key flows and clear preview checks.

## Payment boundary
- [ ] Do not claim a payment is completed until a verified payment provider flow is configured; checkout stays explicitly unpaid.
