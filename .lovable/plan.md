# Live Robinson Plaza Seller Workspace

## Goal
Replace the demo behavior in the store-owner dashboard, My Products, Add Product, and Store Settings with a polished, responsive, database-backed workspace that keeps Robinson Plaza's green-and-white identity.

## Build
- Use the signed-in user's Cloud session and row-level access rules to load only stores they own, plus their products and available order/settings data.
- Secure seller and administrator permissions without trusting editable profile role fields. Keep owner access tied to authenticated ownership; show a clear unlinked-account state rather than exposing sample stores as editable.
- Make product listing, search/status filters, add/edit/delete, stock/price/category/condition fields, and store profile settings save to the existing Cloud tables.
- Add a public shop-image bucket with public reads and authenticated owner-only uploads/changes/deletes; persist image URLs on the matching store/product records.
- Redesign the seller navigation, data summary, product management, upload form, and settings views for desktop and mobile, including loading, empty, save, and error states.

## Data and access
The existing sample stores are not linked to owners, and the requested account is not yet email-verified. Do not assign a store until the user confirms the store and the account is verified. Do not invent order or sales activity; report only database-backed values.

## Verification
Run focused data/access tests and verify the seller flow against an authenticated, owner-linked account when one is available. Confirm builds and responsive dashboard, product, upload, and settings states. Payment handling is outside this change and remains unclaimed/unmodified.

## Technical details
Use the existing generated Supabase client in browser actions so RLS applies; use migrations for additive schema/policy changes and the Storage API for the bucket. Keep the shared customer marketplace shell and catalogue unchanged.
