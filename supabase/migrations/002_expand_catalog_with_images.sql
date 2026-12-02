-- Expand Robinson Plaza catalog (FIXED: single quotes for Postgres strings)
-- Also ensure logo columns exist on shops

alter table if exists public.shops
  add column if not exists logo text,
  add column if not exists banner_image text;


-- Expand Robinson Plaza catalog: 40 shops, products with image_url
-- Safe to re-run: uses on conflict do nothing / updates by slug

insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111101', 'TechHub Warri', 'techhub-warri', 'Premium phones, laptops and gadgets with warranty support.', 'Electronics', 'Chinedu Okoro', 'chinedu@techhub.ng', '+2348010000001', true, 4.8)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111102', 'Fashion Avenue', 'fashion-avenue', 'Trendy clothing and accessories for men and women.', 'Fashion', 'Amaka Eze', 'amaka@fashionavenue.ng', '+2348010000002', true, 4.6)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111103', 'Glow Beauty Bar', 'glow-beauty-bar', 'Skincare, makeup and professional beauty products.', 'Beauty', 'Ngozi Ade', 'ngozi@glowbeauty.ng', '+2348010000003', true, 4.7)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111104', 'HomeComfort Stores', 'homecomfort-stores', 'Home appliances and kitchen essentials.', 'Home', 'Tunde Bakare', 'tunde@homecomfort.ng', '+2348010000004', true, 4.5)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111105', 'Sneaker City', 'sneaker-city', 'Original sneakers and sports footwear.', 'Footwear', 'Emeka Nwosu', 'emeka@sneakercity.ng', '+2348010000005', true, 4.9)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111106', 'Gadget Zone', 'gadget-zone', 'Affordable accessories, power banks and audio gear.', 'Electronics', 'Fatima Yusuf', 'fatima@gadgetzone.ng', '+2348010000006', false, 4.3)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111107', 'Kids World Plaza', 'kids-world-plaza', 'Toys, school supplies and kids fashion.', 'Kids', 'Blessing Obi', 'blessing@kidsworld.ng', '+2348010000007', true, 4.4)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111108', 'FreshMart Groceries', 'freshmart-groceries', 'Packaged foods, drinks and daily essentials.', 'Grocery', 'Ibrahim Musa', 'ibrahim@freshmart.ng', '+2348010000008', true, 4.2)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111109', 'Royal Bags & Leather', 'royal-bags-leather', 'Handbags, wallets and leather goods.', 'Fashion', 'Chioma Okeke', 'chioma@royalbags.ng', '+2348010000009', true, 4.6)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111110', 'SoundWave Audio', 'soundwave-audio', 'Headphones, speakers and music accessories.', 'Electronics', 'David Okon', 'david@soundwave.ng', '+2348010000010', true, 4.7)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111111', 'PhoneFix Pro', 'phonefix-pro', 'Phone repairs, screen replacements and accessories.', 'Repairs', 'Samuel Idehen', 'samuel@phonefix.ng', '+2348010000011', true, 4.8)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111112', 'Urban Styles', 'urban-styles', 'Streetwear, jeans and casual fits.', 'Fashion', 'Kehinde Bello', 'kehinde@urbanstyles.ng', '+2348010000012', false, 4.1)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111113', 'Delta Pharma Plus', 'delta-pharma-plus', 'OTC medicines, vitamins and health products.', 'Health', 'Dr. Aisha Bello', 'aisha@deltapharma.ng', '+2348010000013', true, 4.9)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111114', 'BookNest', 'booknest', 'Books, stationery and study materials.', 'Books', 'Grace Umeh', 'grace@booknest.ng', '+2348010000014', true, 4.5)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111115', 'SportZone Warri', 'sportzone-warri', 'Sportswear, kits and fitness gear.', 'Sports', 'Peter Agbo', 'peter@sportzone.ng', '+2348010000015', true, 4.4)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111116', 'Luxe Watches', 'luxe-watches', 'Wristwatches and smartwatches for every budget.', 'Accessories', 'Anita George', 'anita@luxewatches.ng', '+2348010000016', true, 4.6)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111117', 'KitchenKing', 'kitchenking', 'Cookware, utensils and small kitchen tools.', 'Home', 'Victor Ekanem', 'victor@kitchenking.ng', '+2348010000017', false, 4.0)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111118', 'Pixel Print Hub', 'pixel-print-hub', 'Printing, laminating and office supplies.', 'Services', 'Ruth Abasi', 'ruth@pixelprint.ng', '+2348010000018', true, 4.3)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111119', 'GreenLeaf Organics', 'greenleaf-organics', 'Natural oils, herbs and organic skincare.', 'Beauty', 'Halima Sani', 'halima@greenleaf.ng', '+2348010000019', true, 4.7)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111120', 'AutoCare Plaza', 'autocare-plaza', 'Car accessories, oils and interior care products.', 'Auto', 'James Okafor', 'james@autocare.ng', '+2348010000020', true, 4.5)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111121', 'Mega Mobiles', 'mega-mobiles', 'New and UK-used smartphones with warranty.', 'Electronics', 'Obinna Eze', 'obinna@megamobiles.ng', '+2348010000021', true, 4.6)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111122', 'Classy Couture', 'classy-couture', 'Premium dresses, suits and occasion wear.', 'Fashion', 'Funke Adeyemi', 'funke@classycouture.ng', '+2348010000022', true, 4.8)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111123', 'Perfume Palace', 'perfume-palace', 'Designer and inspired fragrances.', 'Beauty', 'Zainab Lawal', 'zainab@perfumepalace.ng', '+2348010000023', true, 4.5)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111124', 'Cool Breeze Electronics', 'cool-breeze-electronics', 'Fans, ACs and cooling appliances.', 'Home', 'Michael Udo', 'michael@coolbreeze.ng', '+2348010000024', true, 4.4)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111125', 'Step Right', 'step-right', 'Formal shoes, sandals and slippers.', 'Footwear', 'Adaobi Nwankwo', 'adaobi@stepright.ng', '+2348010000025', true, 4.7)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111126', 'Power Hub', 'power-hub', 'Inverters, solar kits and power solutions.', 'Electronics', 'Kingsley Obi', 'kingsley@powerhub.ng', '+2348010000026', true, 4.3)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111127', 'Tiny Toes', 'tiny-toes', 'Baby care, clothing and soft toys.', 'Kids', 'Mercy Johnson', 'mercy@tinytoes.ng', '+2348010000027', true, 4.6)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111128', 'Daily Needs Mart', 'daily-needs-mart', 'Household consumables and snacks.', 'Grocery', 'Sani Abdullahi', 'sani@dailyneeds.ng', '+2348010000028', true, 4.2)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111129', 'Gold Thread', 'gold-thread', 'Ankara, lace and traditional fabrics.', 'Fashion', 'Precious Okon', 'precious@goldthread.ng', '+2348010000029', true, 4.5)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111130', 'Game Arena', 'game-arena', 'Consoles, games and gaming accessories.', 'Electronics', 'Tony Ebi', 'tony@gamearena.ng', '+2348010000030', true, 4.8)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111131', 'Bright Eyes Optical', 'bright-eyes-optical', 'Eyeglasses, contacts and eye care.', 'Health', 'Dr. Linda Okeke', 'linda@brighteyes.ng', '+2348010000031', true, 4.7)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111132', 'Study Smart', 'study-smart', 'Exam prep, novels and office stationery.', 'Books', 'Chika Obi', 'chika@studysmart.ng', '+2348010000032', true, 4.4)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111133', 'Fit Life Gym Gear', 'fit-life-gym-gear', 'Weights, resistance bands and gym wear.', 'Sports', 'Bruno Mensah', 'bruno@fitlife.ng', '+2348010000033', true, 4.5)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111134', 'Jewel Box', 'jewel-box', 'Fashion jewelry, beads and gift sets.', 'Accessories', 'Esther Bassey', 'esther@jewelbox.ng', '+2348010000034', true, 4.6)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111135', 'Fresh Linen Home', 'fresh-linen-home', 'Bed sheets, towels and home textiles.', 'Home', 'Nneka Ibe', 'nneka@freshlinen.ng', '+2348010000035', true, 4.3)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111136', 'Print Pro Studio', 'print-pro-studio', 'Large format prints, banners and branding.', 'Services', 'Richard Amadi', 'richard@printpro.ng', '+2348010000036', true, 4.4)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111137', 'Herbal Roots', 'herbal-roots', 'Herbal soaps, scrubs and wellness packs.', 'Beauty', 'Amina Yusuf', 'amina@herbalroots.ng', '+2348010000037', true, 4.7)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111138', 'Motor Parts Direct', 'motor-parts-direct', 'Filters, plugs and car care essentials.', 'Auto', 'Felix Okoro', 'felix@motorparts.ng', '+2348010000038', true, 4.2)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111139', 'Smart Living', 'smart-living', 'Smart home devices and LED lighting.', 'Electronics', 'Julia Ekanem', 'julia@smartliving.ng', '+2348010000039', true, 4.5)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;
insert into public.shops (id, name, slug, description, category, owner_name, owner_email, phone, is_verified, rating)
values ('11111111-1111-1111-1111-111111111140', 'Plaza Tailors', 'plaza-tailors', 'Custom tailoring and alterations.', 'Fashion', 'Godwin Etuk', 'godwin@plazatailors.ng', '+2348010000040', true, 4.8)
on conflict (slug) do update set description = excluded.description, category = excluded.category, owner_name = excluded.owner_name, owner_email = excluded.owner_email, phone = excluded.phone, is_verified = excluded.is_verified, rating = excluded.rating;

-- Products with images
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111101', 'iPhone 14 128GB', 'iphone-14-128gb', 'Refurbished iPhone 14 with 6 months seller warranty.', 'Phones', 520000, 580000, 8, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111101', 'Samsung Galaxy A54', 'samsung-galaxy-a54', '6.4-inch Super AMOLED, 128GB storage, dual SIM.', 'Phones', 285000, 310000, 12, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111101', 'HP Pavilion 15', 'hp-pavilion-15', 'Intel Core i5, 16GB RAM, 512GB SSD.', 'Laptops', 410000, 450000, 5, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111102', 'Ankara Midi Dress', 'ankara-midi-dress', 'Hand-tailored Ankara midi dress.', 'Fashion', 18500, 22000, 25, 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111102', 'Men Casual Shirt Pack', 'mens-casual-shirt-pack', 'Pack of 3 breathable cotton shirts.', 'Fashion', 14500, null, 40, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111102', 'Women Blazer', 'womens-blazer', 'Structured blazer for office and events.', 'Fashion', 32000, 38000, 10, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111103', 'Vitamin C Serum 30ml', 'vitamin-c-serum-30ml', 'Brightening serum for dull skin.', 'Beauty', 7500, 9000, 60, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111103', 'Matte Lipstick Set', 'matte-lipstick-set', 'Set of 4 long-wear matte lipsticks.', 'Beauty', 9800, null, 35, 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111103', 'Shea Body Butter', 'shea-body-butter', 'Rich body butter with pure shea.', 'Beauty', 4500, 5500, 80, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111104', 'Binatone Standing Fan', 'binatone-standing-fan', '16-inch standing fan with remote.', 'Home', 42000, 48000, 15, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111104', 'Electric Kettle 1.7L', 'electric-kettle-17l', 'Stainless steel kettle auto shut-off.', 'Home', 12500, null, 30, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111104', 'Non-stick Pot Set', 'nonstick-pot-set', '5-piece non-stick cookware set.', 'Home', 28000, 34000, 12, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111105', 'Nike Air Force 1', 'nike-air-force-1', 'Classic white Air Force 1 with box.', 'Footwear', 78000, 89000, 7, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111105', 'Adidas Samba', 'adidas-samba', 'Retro Adidas Samba black/white.', 'Footwear', 65000, null, 9, 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111105', 'Men Leather Loafers', 'mens-leather-loafers', 'Hand-finished leather loafers.', 'Footwear', 24000, 28000, 14, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111106', '20000mAh Power Bank', '20000mah-power-bank', 'Fast-charge dual USB power bank.', 'Electronics', 11500, 14000, 50, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111106', 'Type-C Fast Charger', 'type-c-fast-charger', '25W USB-C wall charger with cable.', 'Electronics', 6500, null, 70, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111106', 'Wireless Earbuds', 'wireless-earbuds', 'Bluetooth 5.3 earbuds with case.', 'Electronics', 15000, 18000, 40, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111107', 'Kids School Backpack', 'kids-school-backpack', 'Durable backpack ages 6-12.', 'Kids', 8500, 10000, 28, 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111107', 'Educational Toy Set', 'educational-toy-set', 'STEM building blocks set.', 'Kids', 12000, null, 20, 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111107', 'Boys Polo Shirt', 'boys-polo-shirt', 'Cotton polo for school and play.', 'Kids', 4500, 5500, 35, 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111108', 'Vegetable Oil 5L', 'vegetable-oil-5l', 'Pure vegetable cooking oil 5L.', 'Grocery', 9800, null, 45, 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111108', 'Indomie Carton 40', 'indomie-carton-40', 'Full carton Indomie chicken flavor.', 'Grocery', 14500, 16000, 25, 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111108', 'Peak Milk 400g', 'peak-milk-400g', 'Peak powdered milk tin.', 'Grocery', 3200, null, 90, 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111109', 'Leather Crossbody Bag', 'leather-crossbody-bag', 'Genuine leather crossbody bag.', 'Fashion', 22000, 27000, 11, 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111109', 'Men Wallet', 'mens-wallet', 'Slim bifold wallet with card slots.', 'Fashion', 6500, null, 40, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111110', 'Sony WH-CH520', 'sony-wh-ch520', 'Wireless on-ear headphones.', 'Electronics', 48000, 55000, 10, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111110', 'JBL Flip 6', 'jbl-flip-6', 'Portable Bluetooth speaker IP67.', 'Electronics', 72000, null, 6, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111110', 'Phone Tripod Stand', 'phone-tripod-stand', 'Flexible tripod for phones.', 'Electronics', 5500, 7000, 30, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111111', 'Tempered Glass', 'tempered-glass-universal', '9H tempered glass screen protector.', 'Accessories', 2500, null, 100, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111111', 'Phone Case Bundle', 'phone-case-bundle', 'Protective case + screen guard.', 'Accessories', 4000, 5500, 55, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111112', 'Denim Jeans', 'denim-jeans', 'Slim-fit stretch denim jeans.', 'Fashion', 16000, 19000, 22, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111112', 'Graphic Hoodie', 'graphic-hoodie', 'Heavyweight cotton hoodie.', 'Fashion', 19500, null, 18, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111113', 'Paracetamol 500mg', 'paracetamol-500mg', 'Pack of 20 tablets.', 'Health', 800, null, 200, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111113', 'Vitamin C Tablets', 'vitamin-c-tablets', 'Immune support, 100 tablets.', 'Health', 3500, 4200, 70, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111113', 'Blood Pressure Monitor', 'blood-pressure-monitor', 'Digital arm BP monitor.', 'Health', 18500, null, 12, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111114', 'JAMB Prep Guide 2026', 'jamb-prep-guide-2026', 'Updated JAMB practice questions.', 'Books', 4500, null, 40, 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111114', 'A4 Exercise Books 10', 'a4-exercise-books-10', 'Pack of 10 ruled exercise books.', 'Books', 2800, 3500, 80, 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111115', 'Football Jersey', 'football-jersey', 'Breathable match jersey.', 'Sports', 12000, 15000, 25, 'https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111115', 'Yoga Mat', 'yoga-mat', 'Non-slip exercise mat.', 'Sports', 9500, null, 20, 'https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111116', 'Casio Classic Watch', 'casio-classic-watch', 'Durable classic digital watch.', 'Accessories', 18500, 22000, 15, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111116', 'Smart Watch Series X', 'smart-watch-series-x', 'Fitness smartwatch with HR.', 'Accessories', 32000, 38000, 10, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111117', 'Ceramic Knife Set', 'ceramic-knife-set', '3-piece ceramic knife set.', 'Home', 14000, null, 16, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111117', 'Spice Rack Organizer', 'spice-rack-organizer', 'Rotating spice rack.', 'Home', 8900, 11000, 14, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111118', 'A4 Colour Print', 'a4-colour-print', 'High-quality colour printing per page.', 'Services', 150, null, 999, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111118', 'Business Card Pack 100', 'business-card-pack-100', 'Premium matte business cards.', 'Services', 7500, 9000, 40, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111119', 'Black Seed Oil 100ml', 'black-seed-oil-100ml', 'Cold-pressed black seed oil.', 'Beauty', 5500, null, 45, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111119', 'Natural Hair Growth Oil', 'natural-hair-growth-oil', 'Rosemary, castor and coconut blend.', 'Beauty', 4800, 6000, 50, 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111120', 'Car Phone Holder', 'car-phone-holder', 'Dashboard phone mount 360.', 'Auto', 4500, null, 35, 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111120', 'Engine Oil 4L', 'engine-oil-4l', 'Premium semi-synthetic oil.', 'Auto', 18500, 21000, 20, 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111121', 'iPhone 13 128GB', 'iphone-13-128gb', 'Clean UK-used iPhone 13, battery 88%+.', 'Phones', 390000, 430000, 6, 'https://images.unsplash.com/photo-1592890288564-76628a30a743?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111121', 'Tecno Camon 30', 'tecno-camon-30', '6.78-inch AMOLED, strong camera phone.', 'Phones', 210000, 235000, 15, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111122', 'Lace Party Gown', 'lace-party-gown', 'Elegant lace gown for events.', 'Fashion', 45000, 52000, 8, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111122', 'Men Agbada Set', 'men-agbada-set', 'Premium embroidered agbada set.', 'Fashion', 65000, null, 5, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111123', 'Luxury Oud Perfume', 'luxury-oud-perfume', 'Long-lasting oud fragrance 100ml.', 'Beauty', 18000, 22000, 20, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111123', 'Fresh Citrus Mist', 'fresh-citrus-mist', 'Light everyday body mist.', 'Beauty', 6500, null, 30, 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111124', 'Standing Fan 18inch', 'standing-fan-18inch', 'Heavy-duty 18-inch standing fan.', 'Home', 48000, 54000, 10, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111124', 'Table Fan', 'table-fan', 'Compact table fan for rooms.', 'Home', 16500, null, 22, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111125', 'Official Leather Shoes', 'official-leather-shoes', 'Black formal leather shoes.', 'Footwear', 28000, 32000, 12, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111125', 'Women Flat Sandals', 'women-flat-sandals', 'Comfortable everyday sandals.', 'Footwear', 9500, 12000, 25, 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111126', '1.5kVA Inverter', 'inverter-15kva', 'Pure sine wave inverter for home.', 'Electronics', 185000, 210000, 4, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111126', 'Solar Panel 200W', 'solar-panel-200w', 'Monocrystalline 200W panel.', 'Electronics', 72000, null, 8, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111127', 'Baby Onesie Pack', 'baby-onesie-pack', 'Pack of 5 soft cotton onesies.', 'Kids', 7500, 9000, 30, 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111127', 'Soft Plush Teddy', 'soft-plush-teddy', 'Cuddly teddy bear for kids.', 'Kids', 5500, null, 40, 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111128', 'Tissue Pack 12', 'tissue-pack-12', '12 rolls bathroom tissue.', 'Grocery', 4800, null, 50, 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111128', 'Detergent 2kg', 'detergent-2kg', 'Powerful laundry detergent.', 'Grocery', 3500, 4200, 60, 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111129', 'Ankara Fabric 6 Yards', 'ankara-fabric-6yards', 'Premium wax print 6 yards.', 'Fashion', 12000, 15000, 35, 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111129', 'Lace Fabric 5 Yards', 'lace-fabric-5yards', 'Soft French lace 5 yards.', 'Fashion', 28000, null, 18, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111130', 'PS5 DualSense Pad', 'ps5-dualsense-pad', 'Official DualSense controller.', 'Electronics', 55000, 62000, 7, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111130', 'FIFA 25 Disc', 'fifa-25-disc', 'Latest football game disc.', 'Electronics', 32000, null, 12, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111131', 'Blue Light Glasses', 'blue-light-glasses', 'Anti-blue light computer glasses.', 'Health', 8500, 10000, 25, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111131', 'Reading Glasses', 'reading-glasses', 'Stylish reading glasses +1.50.', 'Health', 4500, null, 40, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111132', 'WAEC Past Questions', 'waec-past-questions', 'Compiled WAEC past questions.', 'Books', 3500, null, 55, 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111132', 'Scientific Calculator', 'scientific-calculator', 'Exam-approved scientific calculator.', 'Books', 6500, 8000, 30, 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111133', 'Dumbbell Pair 5kg', 'dumbbell-pair-5kg', 'Rubber-coated 5kg pair.', 'Sports', 14000, 16000, 15, 'https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111133', 'Resistance Band Set', 'resistance-band-set', '5-level resistance band set.', 'Sports', 7500, null, 28, 'https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111134', 'Gold-plated Necklace', 'gold-plated-necklace', 'Elegant gold-plated necklace.', 'Accessories', 9500, 12000, 20, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111134', 'Pearl Earring Set', 'pearl-earring-set', 'Classic pearl stud earrings.', 'Accessories', 5500, null, 35, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111135', 'Duvet Set Queen', 'duvet-set-queen', 'Queen size duvet with pillowcases.', 'Home', 28000, 34000, 10, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111135', 'Bath Towel Set', 'bath-towel-set', 'Soft 4-piece bath towel set.', 'Home', 12000, null, 22, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111136', 'Flex Banner 3x6', 'flex-banner-3x6', 'Full colour outdoor banner.', 'Services', 9000, 11000, 50, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111136', 'Roll-up Banner', 'roll-up-banner', 'Retractable roll-up stand banner.', 'Services', 15000, null, 20, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111137', 'Black Soap 500g', 'black-soap-500g', 'Natural African black soap.', 'Beauty', 2500, null, 80, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111137', 'Body Scrub Jar', 'body-scrub-jar', 'Sugar body scrub with oils.', 'Beauty', 4800, 6000, 40, 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111138', 'Oil Filter Universal', 'oil-filter-universal', 'Compatible oil filter for common cars.', 'Auto', 3500, null, 45, 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111138', 'Car Wash Kit', 'car-wash-kit', 'Shampoo, sponge and microfiber kit.', 'Auto', 6500, 8000, 25, 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111139', 'Smart LED Bulb', 'smart-led-bulb', 'WiFi colour LED bulb.', 'Electronics', 7500, 9000, 40, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111139', 'Extension Socket 6-Way', 'extension-socket-6way', 'Surge-protected 6-way extension.', 'Electronics', 5500, null, 50, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111140', 'Custom Suit Measurement', 'custom-suit-measurement', 'Full measurement and suit tailoring deposit.', 'Fashion', 25000, null, 99, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80', true, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;
insert into public.products (shop_id, name, slug, description, category, price_ngn, compare_at_ngn, stock, image_url, is_featured, is_active)
values ('11111111-1111-1111-1111-111111111140', 'Shirt Alteration', 'shirt-alteration', 'Professional shirt resizing.', 'Fashion', 3000, null, 99, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', false, true)
on conflict (shop_id, slug) do update set description = excluded.description, price_ngn = excluded.price_ngn, compare_at_ngn = excluded.compare_at_ngn, stock = excluded.stock, image_url = excluded.image_url, is_featured = excluded.is_featured, is_active = true;

-- Logos & banners for shops (Kitchen King and others get real images, not initials only)
update public.shops set
  logo = coalesce(logo, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&q=80'),
  banner_image = coalesce(banner_image, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80')
where slug = 'techhub-warri';

update public.shops set
  logo = coalesce(logo, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=200&q=80'),
  banner_image = coalesce(banner_image, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80')
where slug in ('fashion-avenue', 'fashion-world');

update public.shops set
  logo = coalesce(logo, 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=200&q=80'),
  banner_image = coalesce(banner_image, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80')
where slug like '%kitchen%';

update public.shops set
  logo = coalesce(logo, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=200&q=80'),
  banner_image = coalesce(banner_image, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=80')
where slug like '%beauty%' or slug like '%glow%';

update public.shops set
  logo = coalesce(logo, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80'),
  banner_image = coalesce(banner_image, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=80')
where slug like '%gadget%';

-- Fallback logo for any remaining shops without one
update public.shops set
  logo = coalesce(logo, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=200&q=80'),
  banner_image = coalesce(banner_image, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80')
where logo is null or logo = '';
