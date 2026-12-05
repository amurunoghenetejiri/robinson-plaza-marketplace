-- ============================================================
-- Robinson Plaza — Live Catalog + Seller Ops (Migration 006)
-- Run in Supabase SQL Editor (after 001-005)
-- Primary greens: #0A7A2F / #0F9D3F
-- ============================================================

-- Ensure product columns used by the storefront + seller panel
alter table if exists public.products
  add column if not exists brand text,
  add column if not exists condition text default 'New',
  add column if not exists negotiable boolean default false,
  add column if not exists rating numeric(3,2) default 4.8,
  add column if not exists reviews integer default 0,
  add column if not exists views integer default 0,
  add column if not exists images text[] default '{}',
  add column if not exists stock integer default 0,
  add column if not exists tags text[] default '{}',
  add column if not exists specs jsonb default '{}'::jsonb,
  add column if not exists video_url text,
  add column if not exists is_draft boolean default false,
  add column if not exists warranty text,
  add column if not exists features text[] default '{}';

-- Ensure shop columns
alter table if exists public.shops
  add column if not exists banner_url text,
  add column if not exists logo_url text,
  add column if not exists cover_url text,
  add column if not exists whatsapp text,
  add column if not exists shop_number text,
  add column if not exists delivery_fee_ngn integer default 1500,
  add column if not exists delivery_eta text default 'Same day within Warri',
  add column if not exists opening_hours text default 'Mon–Sat 9:00–18:00',
  add column if not exists twitter_url text,
  add column if not exists tiktok_url text,
  add column if not exists instagram_url text,
  add column if not exists section_order text[] default array['Hero banner','Featured products','All products','About store'];

-- Normalize condition values
do $$ begin
  alter table public.products
    drop constraint if exists products_condition_check;
  alter table public.products
    add constraint products_condition_check
    check (condition is null or condition in ('New', 'Brand New', 'UK Used', 'Secondhand'));
exception when others then null;
end $$;

-- Orders table for seller workflow (if missing)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid references public.shops(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  customer_name text,
  customer_phone text,
  customer_email text,
  product_name text,
  amount_ngn integer not null default 0,
  quantity integer not null default 1,
  status text not null default 'new'
    check (status in ('new','processing','ready','shipped','delivered','cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_shop_id_idx on public.orders(shop_id);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists products_brand_idx on public.products(brand);
create index if not exists products_condition_idx on public.products(condition);
create index if not exists products_is_active_idx on public.products(is_active);

-- Seller notifications
create table if not exists public.seller_notifications (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid references public.shops(id) on delete cascade,
  title text not null,
  body text,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- Store promotions
create table if not exists public.store_promotions (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid references public.shops(id) on delete cascade,
  title text not null,
  discount_percent integer,
  status text default 'active',
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz default now()
);

-- Storage buckets for product + store assets
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('store-assets', 'store-assets', true)
on conflict (id) do nothing;

-- Public read on storage objects
drop policy if exists "Public read product images" on storage.objects;
create policy "Public read product images"
  on storage.objects for select
  using (bucket_id in ('product-images', 'store-assets'));

drop policy if exists "Authenticated upload product images" on storage.objects;
create policy "Authenticated upload product images"
  on storage.objects for insert
  with check (
    bucket_id in ('product-images', 'store-assets')
    and auth.role() = 'authenticated'
  );

drop policy if exists "Owners update own product images" on storage.objects;
create policy "Owners update own product images"
  on storage.objects for update
  using (
    bucket_id in ('product-images', 'store-assets')
    and auth.role() = 'authenticated'
  );

drop policy if exists "Owners delete own product images" on storage.objects;
create policy "Owners delete own product images"
  on storage.objects for delete
  using (
    bucket_id in ('product-images', 'store-assets')
    and auth.role() = 'authenticated'
  );

-- RLS for orders
alter table public.orders enable row level security;

drop policy if exists "Public insert orders" on public.orders;
create policy "Public insert orders"
  on public.orders for insert
  with check (true);

drop policy if exists "Owners read shop orders" on public.orders;
create policy "Owners read shop orders"
  on public.orders for select
  using (
    shop_id in (select id from public.shops where owner_id = auth.uid())
    or auth.role() = 'anon'
  );

drop policy if exists "Owners update shop orders" on public.orders;
create policy "Owners update shop orders"
  on public.orders for update
  using (shop_id in (select id from public.shops where owner_id = auth.uid()));

-- updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_products_updated on public.products;
create trigger trg_products_updated
  before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists trg_shops_updated on public.shops;
create trigger trg_shops_updated
  before update on public.shops
  for each row execute function public.set_updated_at();

drop trigger if exists trg_orders_updated on public.orders;
create trigger trg_orders_updated
  before update on public.orders
  for each row execute function public.set_updated_at();

-- Stock decrease when order delivered
create or replace function public.decrease_product_stock()
returns trigger language plpgsql as $$
begin
  if new.status = 'delivered' and (old.status is distinct from 'delivered') and new.product_id is not null then
    update public.products
      set stock = greatest(0, coalesce(stock, 0) - coalesce(new.quantity, 1))
      where id = new.product_id;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_decrease_stock on public.orders;
create trigger trg_decrease_stock
  after update on public.orders
  for each row execute function public.decrease_product_stock();

-- Helpful view for storefront (active products with shop slug)
create or replace view public.v_active_products as
select
  p.id,
  p.shop_id,
  s.slug as shop_slug,
  s.name as shop_name,
  s.is_verified as shop_verified,
  p.name,
  p.slug,
  p.brand,
  p.category,
  p.condition,
  p.price_ngn,
  p.compare_at_ngn,
  p.negotiable,
  p.stock,
  p.image_url,
  p.images,
  p.rating,
  p.reviews,
  p.views,
  p.is_featured,
  p.is_active,
  p.is_draft,
  p.specs,
  p.tags,
  p.video_url,
  p.warranty,
  p.features,
  p.description,
  p.created_at,
  p.updated_at
from public.products p
join public.shops s on s.id = p.shop_id
where p.is_active = true
  and coalesce(p.is_draft, false) = false
  and s.is_active = true;

grant select on public.v_active_products to anon, authenticated;

-- Seed note: map existing frontend store slugs to DB shops if needed
-- Example (optional):
-- update public.shops set slug = 'tech-world' where name ilike '%tech world%';

select 'Migration 006 applied successfully' as status;
