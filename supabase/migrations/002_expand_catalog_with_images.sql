-- Robinson Plaza — catalog expand with store logos
-- FIX: use single quotes for string values in PostgreSQL (double quotes = identifiers)

-- Optional: ensure logo column exists on stores
alter table if exists public.stores
  add column if not exists logo text,
  add column if not exists banner_image text,
  add column if not exists tagline text;

-- Upsert sample stores with logos (adjust table/column names to match your schema)
-- If your table uses different columns, map accordingly.

insert into public.stores (
  id,
  name,
  slug,
  description,
  category,
  owner_name,
  email,
  phone,
  verified,
  rating,
  logo,
  banner_image
)
values
  (
    '11111111-1111-1111-1111-111111111101',
    'TechHub Warri',
    'techhub-warri',
    'Premium phones, laptops and gadgets with warranty support.',
    'Electronics',
    'Chinedu Okoro',
    'chinedu@techhub.ng',
    '+2348010000001',
    true,
    4.8,
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80'
  ),
  (
    '11111111-1111-1111-1111-111111111102',
    'Fashion World',
    'fashion-world',
    'Trendy clothing, bags and footwear for men and women.',
    'Fashion',
    'Adaeze Nwosu',
    'ada@fashionworld.ng',
    '+2348010000002',
    true,
    4.8,
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80'
  ),
  (
    '11111111-1111-1111-1111-111111111103',
    'Gadget Hub',
    'gadget-hub',
    'Headphones, chargers, phones and everyday tech accessories.',
    'Electronics',
    'Tunde Bello',
    'tunde@gadgethub.ng',
    '+2348010000003',
    true,
    4.7,
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=80'
  ),
  (
    '11111111-1111-1111-1111-111111111104',
    'Kitchen King',
    'kitchen-king',
    'Kitchen appliances, cookware and home essentials.',
    'Home',
    'Blessing Eze',
    'blessing@kitchenking.ng',
    '+2348010000004',
    true,
    4.6,
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80'
  ),
  (
    '11111111-1111-1111-1111-111111111105',
    'Glow Beauty',
    'glow-beauty',
    'Skincare, makeup and fragrance for everyday glow.',
    'Beauty',
    'Ruth S.',
    'ruth@glowbeauty.ng',
    '+2348010000005',
    true,
    4.7,
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=80'
  )
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  description = excluded.description,
  logo = excluded.logo,
  banner_image = excluded.banner_image,
  verified = excluded.verified,
  rating = excluded.rating;

-- If your unique key is slug instead of id, use:
-- on conflict (slug) do update set ...
