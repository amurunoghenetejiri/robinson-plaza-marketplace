-- Robinson Plaza seller live features
-- Run in Supabase SQL editor after 001-004

alter table if exists public.products
  add column if not exists stock integer default 0,
  add column if not exists tags text[] default '{}',
  add column if not exists specs jsonb default '{}'::jsonb,
  add column if not exists video_url text,
  add column if not exists is_draft boolean default false;

alter table if exists public.shops
  add column if not exists banner_url text,
  add column if not exists logo_url text,
  add column if not exists twitter_url text,
  add column if not exists tiktok_url text,
  add column if not exists instagram_url text,
  add column if not exists delivery_fee_ngn integer default 1500,
  add column if not exists section_order text[] default array['Hero banner','Featured products','All products','About store'];

create table if not exists public.seller_notifications (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid references public.shops(id) on delete cascade,
  title text not null,
  body text,
  is_read boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.store_promotions (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid references public.shops(id) on delete cascade,
  title text not null,
  discount_percent integer,
  status text default 'active',
  created_at timestamptz default now()
);

-- When an order is delivered as delivered, reduce stock (demo trigger)
create or replace function public.decrease_product_stock()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'delivered' and (old.status is distinct from 'delivered') then
    update public.products
      set stock = greatest(0, coalesce(stock, 0) - 1)
      where id = new.product_id;
  end if;
  return new;
end;
$$;

-- Only attach if orders table has product_id + status
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'orders' and column_name = 'product_id'
  ) then
    drop trigger if exists trg_decrease_stock on public.orders;
    create trigger trg_decrease_stock
      after update on public.orders
      for each row execute function public.decrease_product_stock();
  end if;
end $$;
