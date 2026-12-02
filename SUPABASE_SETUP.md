# Robinson Plaza — Supabase / Lovable setup

## 1. Run SQL

Open **Lovable → Database → SQL** (or Supabase SQL Editor) and run:

`supabase/migrations/001_robinson_plaza_auth_and_catalog.sql`

This creates:

- `profiles` (roles: customer, shop_owner, admin)
- `shops` (20 seeded shop owners)
- `products` (50 seeded products)
- RLS policies
- Auto profile on signup trigger
- `admin_stats` view

## 2. Auth settings

In Supabase Auth:

- Enable **Email** provider
- (Optional) disable email confirm for testing

## 3. Create an admin

1. Sign up on the site (`/signup`) with your email
2. Run:

```sql
update public.profiles
set role = 'admin'
where email = 'YOUR_EMAIL@example.com';
```

3. Open `/admin`

## 4. Routes added

| Path | Purpose |
|------|---------|
| `/login` | Sign in |
| `/signup` | Create customer or shop owner account |
| `/admin` | Admin dashboard |
| `/owner` | Shop owner dashboard |
| `/account` | Customer account (existing) |

## 5. Env vars

Ensure Lovable / Vite has:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
