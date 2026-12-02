-- Robinson Plaza seller live tables (run in Supabase SQL editor)
-- Safe to re-run with IF NOT EXISTS patterns

create table if not exists public.seller_product_meta (
  product_id text primary key,
  shop_id uuid references public.shops(id) on delete cascade,
  stock integer not null default 0,
  tags text[] default '{}',
  colour text,
  specs jsonb default '{}'::jsonb,
  video_url text,
  is_draft boolean default false,
  updated_at timestamptz default now()
);

create table if not exists public.store_settings (
  shop_id uuid primary key references public.shops(id) on delete cascade,
  logo_url text,
  banner_url text,
  twitter_url text,
  tiktok_url text,
  instagram_url text,
  delivery_notes text,
  section_order text[] default array['Hero banner','Featured products','All products','About store'],
  updated_at timestamptz default now()
);

create table if not exists public.seller_orders (
  id text primary key,
  shop_id uuid references public.shops(id) on delete cascade,
  product_id text,
  product_name text,
  customer_name text,
  amount_ngn numeric not null default 0,
  status text not null default 'new',
  created_at timestamptz default now()
);

create table if not exists public.seller_notifications (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid references public.shops(id) on delete cascade,
  title text not null,
  body text,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- Decrease stock when order delivered (example trigger helper)
create or replace function public.decrease_product_stock(p_product_id text, p_qty integer default 1)
returns void
language plpgsql
as $$
begin
  update public.seller_product_meta
  set stock = greatest(stock - p_qty, 0), updated_at = now()
  where product_id = p_product_id;
end;
$$;

-- Optional: add stock column on products if your schema allows
-- alter table public.products add column if not exists stock integer default 0;
