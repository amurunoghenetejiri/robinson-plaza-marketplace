-- Robinson Plaza Marketplace — Auth, roles, shops, products
-- Run this entire file in Lovable / Supabase SQL Editor

-- Extensions
create extension if not exists "pgcrypto";

-- Roles enum
do $$ begin
  create type public.user_role as enum ('customer', 'shop_owner', 'admin');
exception when duplicate_object then null;
end $$;

-- Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  phone text,
  role public.user_role not null default 'customer',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Shops / store owners
create table if not exists public.shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  category text,
  owner_name text,
  owner_email text,
  phone text,
  address text default 'Robinson Plaza, Warri, Delta State',
  logo_url text,
  cover_url text,
  is_verified boolean not null default false,
  is_active boolean not null default true,
  rating numeric(3,2) default 4.5,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  name text not null,
  slug text not null,
  description text,
  category text,
  price_ngn integer not null check (price_ngn >= 0),
  compare_at_ngn integer,
  stock integer not null default 0,
  image_url text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (shop_id, slug)
);

create index if not exists products_shop_id_idx on public.products(shop_id);
create index if not exists products_category_idx on public.products(category);
create index if not exists shops_slug_idx on public.shops(slug);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'customer')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(excluded.full_name, profiles.full_name),
        updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.shops enable row level security;
alter table public.products enable row level security;

-- Profiles policies
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Shops: public read active; owners manage own; admins all
drop policy if exists "Public read active shops" on public.shops;
create policy "Public read active shops"
  on public.shops for select using (is_active = true or owner_id = auth.uid());

drop policy if exists "Owners manage own shops" on public.shops;
create policy "Owners manage own shops"
  on public.shops for all using (
    owner_id = auth.uid()
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Products: public read active; owners/admins manage
drop policy if exists "Public read active products" on public.products;
create policy "Public read active products"
  on public.products for select using (
    is_active = true
    or exists (
      select 1 from public.shops s
      where s.id = products.shop_id
        and (s.owner_id = auth.uid()
          or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
    )
  );

drop policy if exists "Owners manage products" on public.products;
create policy "Owners manage products"
  on public.products for all using (
    exists (
      select 1 from public.shops s
      where s.id = products.shop_id
        and (s.owner_id = auth.uid()
          or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
    )
  );

-- ========== SEED: 20 shop owners / shops ==========
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating) values
  ('11111111-1111-1111-1111-111111111101', 'TechHub Warri', 'techhub-warri', 'Premium phones, laptops and gadgets with warranty support.', 'Electronics', 'Chinedu Okoro', 'chinedu@techhub.ng', '+2348010000001', true, 4.8),
  ('11111111-1111-1111-1111-111111111102', 'Fashion Avenue', 'fashion-avenue', 'Trendy clothing and accessories for men and women.', 'Fashion', 'Amaka Eze', 'amaka@fashionavenue.ng', '+2348010000002', true, 4.6),
  ('11111111-1111-1111-1111-111111111103', 'Glow Beauty Bar', 'glow-beauty-bar', 'Skincare, makeup and professional beauty products.', 'Beauty', 'Ngozi Ade', 'ngozi@glowbeauty.ng', '+2348010000003', true, 4.7),
  ('11111111-1111-1111-1111-111111111104', 'HomeComfort Stores', 'homecomfort-stores', 'Home appliances and kitchen essentials.', 'Home', 'Tunde Bakare', 'tunde@homecomfort.ng', '+2348010000004', true, 4.5),
  ('11111111-1111-1111-1111-111111111105', 'Sneaker City', 'sneaker-city', 'Original sneakers and sports footwear.', 'Footwear', 'Emeka Nwosu', 'emeka@sneakercity.ng', '+2348010000005', true, 4.9),
  ('11111111-1111-1111-1111-111111111106', 'Gadget Zone', 'gadget-zone', 'Affordable accessories, power banks and audio gear.', 'Electronics', 'Fatima Yusuf', 'fatima@gadgetzone.ng', '+2348010000006', false, 4.3),
  ('11111111-1111-1111-1111-111111111107', 'Kids World Plaza', 'kids-world-plaza', 'Toys, school supplies and kids fashion.', 'Kids', 'Blessing Obi', 'blessing@kidsworld.ng', '+2348010000007', true, 4.4),
  ('11111111-1111-1111-1111-111111111108', 'FreshMart Groceries', 'freshmart-groceries', 'Packaged foods, drinks and daily essentials.', 'Grocery', 'Ibrahim Musa', 'ibrahim@freshmart.ng', '+2348010000008', true, 4.2),
  ('11111111-1111-1111-1111-111111111109', 'Royal Bags & Leather', 'royal-bags-leather', 'Handbags, wallets and leather goods.', 'Fashion', 'Chioma Okeke', 'chioma@royalbags.ng', '+2348010000009', true, 4.6),
  ('11111111-1111-1111-1111-111111111110', 'SoundWave Audio', 'soundwave-audio', 'Headphones, speakers and music accessories.', 'Electronics', 'David Okon', 'david@soundwave.ng', '+2348010000010', true, 4.7),
  ('11111111-1111-1111-1111-111111111111', 'PhoneFix Pro', 'phonefix-pro', 'Phone repairs, screen replacements and accessories.', 'Repairs', 'Samuel Idehen', 'samuel@phonefix.ng', '+2348010000011', true, 4.8),
  ('11111111-1111-1111-1111-111111111112', 'Urban Styles', 'urban-styles', 'Streetwear, jeans and casual fits.', 'Fashion', 'Kehinde Bello', 'kehinde@urbanstyles.ng', '+2348010000012', false, 4.1),
  ('11111111-1111-1111-1111-111111111113', 'Delta Pharma Plus', 'delta-pharma-plus', 'OTC medicines, vitamins and health products.', 'Health', 'Dr. Aisha Bello', 'aisha@deltapharma.ng', '+2348010000013', true, 4.9),
  ('11111111-1111-1111-1111-111111111114', 'BookNest', 'booknest', 'Books, stationery and study materials.', 'Books', 'Grace Umeh', 'grace@booknest.ng', '+2348010000014', true, 4.5),
  ('11111111-1111-1111-1111-111111111115', 'SportZone Warri', 'sportzone-warri', 'Sportswear, kits and fitness gear.', 'Sports', 'Peter Agbo', 'peter@sportzone.ng', '+2348010000015', true, 4.4),
  ('11111111-1111-1111-1111-111111111116', 'Luxe Watches', 'luxe-watches', 'Wristwatches and smartwatches for every budget.', 'Accessories', 'Anita George', 'anita@luxewatches.ng', '+2348010000016', true, 4.6),
  ('11111111-1111-1111-1111-111111111117', 'KitchenKing', 'kitchenking', 'Cookware, utensils and small kitchen tools.', 'Home', 'Victor Ekanem', 'victor@kitchenking.ng', '+2348010000017', false, 4.0),
  ('11111111-1111-1111-1111-111111111118', 'Pixel Print Hub', 'pixel-print-hub', 'Printing, laminating and office supplies.', 'Services', 'Ruth Abasi', 'ruth@pixelprint.ng', '+2348010000018', true, 4.3),
  ('11111111-1111-1111-1111-111111111119', 'GreenLeaf Organics', 'greenleaf-organics', 'Natural oils, herbs and organic skincare.', 'Beauty', 'Halima Sani', 'halima@greenleaf.ng', '+2348010000019', true, 4.7),
  ('11111111-1111-1111-1111-111111111120', 'AutoCare Plaza', 'autocare-plaza', 'Car accessories, oils and interior care products.', 'Auto', 'James Okafor', 'james@autocare.ng', '+2348010000020', true, 4.5)
on conflict (slug) do nothing;

-- ========== SEED: 50 products ==========
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, is_featured) values
  ('11111111-1111-1111-1111-111111111101', 'iPhone 14 128GB', 'iphone-14-128gb', 'Refurbished iPhone 14 with 6 months seller warranty. Excellent battery health and clean body.', 'Phones', 520000, 580000, 8, true),
  ('11111111-1111-1111-1111-111111111101', 'Samsung Galaxy A54', 'samsung-galaxy-a54', '6.4-inch Super AMOLED, 128GB storage, dual SIM — ideal everyday Android phone.', 'Phones', 285000, 310000, 12, true),
  ('11111111-1111-1111-1111-111111111101', 'HP Pavilion 15', 'hp-pavilion-15', 'Intel Core i5, 16GB RAM, 512GB SSD. Perfect for school and office work.', 'Laptops', 410000, 450000, 5, false),
  ('11111111-1111-1111-1111-111111111102', 'Ankara Midi Dress', 'ankara-midi-dress', 'Hand-tailored Ankara midi dress with soft lining. Available in multiple patterns.', 'Fashion', 18500, 22000, 25, true),
  ('11111111-1111-1111-1111-111111111102', 'Men''s Casual Shirt Pack', 'mens-casual-shirt-pack', 'Pack of 3 breathable cotton shirts in neutral colors.', 'Fashion', 14500, null, 40, false),
  ('11111111-1111-1111-1111-111111111102', 'Women''s Blazer', 'womens-blazer', 'Structured blazer for office and events. Slim fit, fully lined.', 'Fashion', 32000, 38000, 10, true),
  ('11111111-1111-1111-1111-111111111103', 'Vitamin C Serum 30ml', 'vitamin-c-serum-30ml', 'Brightening serum for dull skin. Lightweight and non-greasy formula.', 'Beauty', 7500, 9000, 60, true),
  ('11111111-1111-1111-1111-111111111103', 'Matte Lipstick Set', 'matte-lipstick-set', 'Set of 4 long-wear matte lipsticks in popular Nigerian skin-friendly shades.', 'Beauty', 9800, null, 35, false),
  ('11111111-1111-1111-1111-111111111103', 'Shea Body Butter', 'shea-body-butter', 'Rich body butter with pure shea and coconut oil. Deep moisture for dry skin.', 'Beauty', 4500, 5500, 80, false),
  ('11111111-1111-1111-1111-111111111104', 'Binatone Standing Fan', 'binatone-standing-fan', '16-inch standing fan with remote and 3-speed control.', 'Home', 42000, 48000, 15, true),
  ('11111111-1111-1111-1111-111111111104', 'Electric Kettle 1.7L', 'electric-kettle-17l', 'Stainless steel kettle with auto shut-off and boil-dry protection.', 'Home', 12500, null, 30, false),
  ('11111111-1111-1111-1111-111111111104', 'Non-stick Pot Set', 'nonstick-pot-set', '5-piece non-stick cookware set suitable for gas and electric stoves.', 'Home', 28000, 34000, 12, true),
  ('11111111-1111-1111-1111-111111111105', 'Nike Air Force 1', 'nike-air-force-1', 'Classic white Air Force 1 sneakers. Authentic pair with box.', 'Footwear', 78000, 89000, 7, true),
  ('11111111-1111-1111-1111-111111111105', 'Adidas Samba', 'adidas-samba', 'Retro Adidas Samba in black/white. Comfortable everyday trainers.', 'Footwear', 65000, null, 9, true),
  ('11111111-1111-1111-1111-111111111105', 'Men''s Leather Loafers', 'mens-leather-loafers', 'Hand-finished leather loafers for formal and smart-casual looks.', 'Footwear', 24000, 28000, 14, false),
  ('11111111-1111-1111-1111-111111111106', '20,000mAh Power Bank', '20000mah-power-bank', 'Fast-charge power bank with dual USB ports and LED indicator.', 'Electronics', 11500, 14000, 50, true),
  ('11111111-1111-1111-1111-111111111106', 'Type-C Fast Charger', 'type-c-fast-charger', '25W USB-C wall charger compatible with Android and iPhone (with cable).', 'Electronics', 6500, null, 70, false),
  ('11111111-1111-1111-1111-111111111106', 'Wireless Earbuds', 'wireless-earbuds', 'Bluetooth 5.3 earbuds with charging case and noise isolation.', 'Electronics', 15000, 18000, 40, true),
  ('11111111-1111-1111-1111-111111111107', 'Kids School Backpack', 'kids-school-backpack', 'Durable backpack with multiple compartments for ages 6–12.', 'Kids', 8500, 10000, 28, false),
  ('11111111-1111-1111-1111-111111111107', 'Educational Toy Set', 'educational-toy-set', 'STEM building blocks set that encourages creativity and problem solving.', 'Kids', 12000, null, 20, true),
  ('11111111-1111-1111-1111-111111111107', 'Boys Polo Shirt', 'boys-polo-shirt', 'Cotton polo shirt for school and play. Soft and easy to wash.', 'Kids', 4500, 5500, 35, false),
  ('11111111-1111-1111-1111-111111111108', 'Vegetable Oil 5L', 'vegetable-oil-5l', 'Pure vegetable cooking oil, sealed 5-litre bottle.', 'Grocery', 9800, null, 45, false),
  ('11111111-1111-1111-1111-111111111108', 'Indomie Carton (40 packs)', 'indomie-carton-40', 'Full carton of Indomie chicken flavor noodles.', 'Grocery', 14500, 16000, 25, true),
  ('11111111-1111-1111-1111-111111111108', 'Peak Milk 400g', 'peak-milk-400g', 'Peak powdered milk tin — rich and creamy.', 'Grocery', 3200, null, 90, false),
  ('11111111-1111-1111-1111-111111111109', 'Leather Crossbody Bag', 'leather-crossbody-bag', 'Genuine leather crossbody bag with adjustable strap.', 'Fashion', 22000, 27000, 11, true),
  ('11111111-1111-1111-1111-111111111109', 'Men''s Wallet', 'mens-wallet', 'Slim bifold wallet with card slots and cash pocket.', 'Fashion', 6500, null, 40, false),
  ('11111111-1111-1111-1111-111111111110', 'Sony WH-CH520', 'sony-wh-ch520', 'Wireless on-ear headphones with long battery life and clear sound.', 'Electronics', 48000, 55000, 10, true),
  ('11111111-1111-1111-1111-111111111110', 'JBL Flip 6', 'jbl-flip-6', 'Portable Bluetooth speaker with powerful bass and IP67 rating.', 'Electronics', 72000, null, 6, true),
  ('11111111-1111-1111-1111-111111111110', 'Phone Tripod Stand', 'phone-tripod-stand', 'Flexible tripod for phones — ideal for content creators.', 'Electronics', 5500, 7000, 30, false),
  ('11111111-1111-1111-1111-111111111111', 'Tempered Glass (Universal)', 'tempered-glass-universal', '9H tempered glass screen protector. Fitting available in-store.', 'Accessories', 2500, null, 100, false),
  ('11111111-1111-1111-1111-111111111111', 'Phone Case Bundle', 'phone-case-bundle', 'Protective case + screen guard combo for popular models.', 'Accessories', 4000, 5500, 55, true),
  ('11111111-1111-1111-1111-111111111112', 'Denim Jeans', 'denim-jeans', 'Slim-fit stretch denim jeans. Multiple waist sizes available.', 'Fashion', 16000, 19000, 22, false),
  ('11111111-1111-1111-1111-111111111112', 'Graphic Hoodie', 'graphic-hoodie', 'Heavyweight cotton hoodie with unique plaza graphic print.', 'Fashion', 19500, null, 18, true),
  ('11111111-1111-1111-1111-111111111113', 'Paracetamol 500mg (Pack)', 'paracetamol-500mg', 'Pack of 20 tablets for pain and fever relief.', 'Health', 800, null, 200, false),
  ('11111111-1111-1111-1111-111111111113', 'Vitamin C Tablets', 'vitamin-c-tablets', 'Immune support vitamin C, 100 tablets.', 'Health', 3500, 4200, 70, true),
  ('11111111-1111-1111-1111-111111111113', 'Blood Pressure Monitor', 'blood-pressure-monitor', 'Digital arm BP monitor with easy-read display.', 'Health', 18500, null, 12, false),
  ('11111111-1111-1111-1111-111111111114', 'JAMB Prep Guide 2026', 'jamb-prep-guide-2026', 'Updated JAMB practice questions with answers and tips.', 'Books', 4500, null, 40, true),
  ('11111111-1111-1111-1111-111111111114', 'A4 Exercise Books (10)', 'a4-exercise-books-10', 'Pack of 10 ruled exercise books for school.', 'Books', 2800, 3500, 80, false),
  ('11111111-1111-1111-1111-111111111115', 'Football Jersey', 'football-jersey', 'Breathable match jersey — club and national designs available.', 'Sports', 12000, 15000, 25, true),
  ('11111111-1111-1111-1111-111111111115', 'Yoga Mat', 'yoga-mat', 'Non-slip exercise mat for home workouts.', 'Sports', 9500, null, 20, false),
  ('11111111-1111-1111-1111-111111111116', 'Casio Classic Watch', 'casio-classic-watch', 'Durable classic digital watch with backlight and alarm.', 'Accessories', 18500, 22000, 15, true),
  ('11111111-1111-1111-1111-111111111116', 'Smart Watch Series X', 'smart-watch-series-x', 'Fitness smartwatch with heart-rate tracking and notifications.', 'Accessories', 32000, 38000, 10, true),
  ('11111111-1111-1111-1111-111111111117', 'Ceramic Knife Set', 'ceramic-knife-set', '3-piece ceramic knife set with protective sheaths.', 'Home', 14000, null, 16, false),
  ('11111111-1111-1111-1111-111111111117', 'Spice Rack Organizer', 'spice-rack-organizer', 'Rotating spice rack — keeps your kitchen neat.', 'Home', 8900, 11000, 14, false),
  ('11111111-1111-1111-1111-111111111118', 'A4 Colour Print (per page)', 'a4-colour-print', 'High-quality colour printing. Bulk discounts available.', 'Services', 150, null, 999, false),
  ('11111111-1111-1111-1111-111111111118', 'Business Card Pack (100)', 'business-card-pack-100', 'Premium matte business cards, custom design support.', 'Services', 7500, 9000, 40, true),
  ('11111111-1111-1111-1111-111111111119', 'Black Seed Oil 100ml', 'black-seed-oil-100ml', 'Cold-pressed black seed oil for wellness and skin care.', 'Beauty', 5500, null, 45, true),
  ('11111111-1111-1111-1111-111111111119', 'Natural Hair Growth Oil', 'natural-hair-growth-oil', 'Blend of rosemary, castor and coconut oils for healthier hair.', 'Beauty', 4800, 6000, 50, true),
  ('11111111-1111-1111-1111-111111111120', 'Car Phone Holder', 'car-phone-holder', 'Dashboard phone mount with strong grip and 360° rotation.', 'Auto', 4500, null, 35, false),
  ('11111111-1111-1111-1111-111111111120', 'Engine Oil 4L', 'engine-oil-4l', 'Premium semi-synthetic engine oil suitable for most vehicles.', 'Auto', 18500, 21000, 20, true)
on conflict do nothing;

-- Helper view for admin stats
create or replace view public.admin_stats as
select
  (select count(*) from public.shops where is_active) as active_shops,
  (select count(*) from public.products where is_active) as active_products,
  (select count(*) from public.profiles where role = 'customer') as customers,
  (select count(*) from public.profiles where role = 'shop_owner') as shop_owners,
  (select count(*) from public.profiles where role = 'admin') as admins;

grant select on public.admin_stats to anon, authenticated;

-- After creating your first admin user in Auth, promote with:
-- update public.profiles set role = 'admin' where email = 'you@example.com';
