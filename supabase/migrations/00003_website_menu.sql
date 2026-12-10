-- ─────────────────────────────────────────────────────────────────────────
-- Public website enrichment for the SeaPride POS menu.
-- Additive + idempotent. Safe to run against the live POS database.
-- ─────────────────────────────────────────────────────────────────────────

alter table public.menu_categories
  add column if not exists icon text,
  add column if not exists note text,
  add column if not exists image_url text,
  add column if not exists sort_order integer not null default 0,
  add column if not exists show_on_website boolean not null default true;

alter table public.menu_items
  add column if not exists description text,
  add column if not exists image_url text,
  add column if not exists serves text,
  add column if not exists tags text[] not null default '{}',
  add column if not exists is_featured boolean not null default false,
  add column if not exists sort_order integer not null default 0,
  add column if not exists show_on_website boolean not null default true;

create index if not exists idx_menu_items_category on public.menu_items(category_id);
create index if not exists idx_menu_items_website on public.menu_items(show_on_website, is_available);

grant select on public.menu_categories to anon, authenticated;
grant select on public.menu_items to anon, authenticated;

-- Hide operational-only POS categories from the public menu.
update public.menu_categories
set show_on_website = false
where lower(btrim(name)) in ('delivery', 'reservation', 'takeaway', 'fish');

-- Public ordering.
update public.menu_categories c
set sort_order = v.ord
from (values
  ('breakfast', 10), ('starters', 20), ('soups', 30), ('african soups', 40),
  ('seafood platters', 50), ('special grilles', 60), ('food', 65), ('rice', 70),
  ('pasta', 80), ('wraps', 90), ('finger food', 100), ('swallow', 110),
  ('sauces & dips', 120), ('extras', 130),
  ('wine', 200), ('champagne', 210), ('cognac', 220), ('whiskey', 230),
  ('spirit', 240), ('beer', 250), ('soft drinks', 260), ('juices', 270),
  ('water', 280), ('henekien', 290)
) as v(n, ord)
where lower(btrim(c.name)) = v.n;

-- Category notes for the public menu.
update public.menu_categories c set note = v.note
from (values
  ('breakfast', 'Slow mornings, done properly.'),
  ('starters', 'Light, bright plates to open the meal.'),
  ('soups', 'Broths simmered low and slow.'),
  ('african soups', 'Deep, peppery pots served with your choice of swallow.'),
  ('seafood platters', 'Table-filling centrepieces built for sharing.'),
  ('special grilles', 'Charcoal-fired fish and steaks, finished with smoke and citrus.'),
  ('food', 'The chef''s catch.'),
  ('rice', 'Fragrant rice simmered with stock, spice and the day''s catch.'),
  ('pasta', 'Hand-tossed pasta with seafood, cream and bright sauces.'),
  ('wraps', 'Folded and grilled to order.'),
  ('finger food', 'Bite-sized seafood and small chops for the table.'),
  ('swallow', 'Hand-rolled swallow to carry the soups.'),
  ('sauces & dips', 'House-made sauces to sharpen every bite.'),
  ('extras', 'The finishing touches.'),
  ('wine', 'Bottles chosen to sit alongside seafood.'),
  ('champagne', 'Celebration bottles, chilled and ready.'),
  ('cognac', 'Spirits for the table, neat or on the rocks.'),
  ('whiskey', 'Slow sippers and easy pours.'),
  ('spirit', 'Spirits for the table.'),
  ('beer', 'Cold beer, poured.'),
  ('soft drinks', 'Refreshments, chilled.'),
  ('juices', 'Cold-pressed and chilled.'),
  ('water', 'Still and sparkling.')
) as v(n, note)
where lower(btrim(c.name)) = v.n;

-- Homepage signatures.
update public.menu_items
set is_featured = true
where lower(btrim(name)) in (
  lower('Sea''s Bounty Platter'),
  lower('Cajun Seafood Boil'),
  lower('Italian Seafood Pasta'),
  lower('Bbq Croaker Fish'),
  lower('Seapride Special Rice'),
  lower('Prawn Cocktail Salad')
);

update public.menu_items i set description = v.descr
from (values
  ('Sea''s Bounty Platter', 'A table-filling spread of grilled lobster, prawns, crab and fish, finished with garlic butter and citrus.'),
  ('Cajun Seafood Boil', 'Prawns, crab and shellfish boiled in a smoky Cajun broth, with corn and potatoes.'),
  ('Italian Seafood Pasta', 'Pasta tossed with prawns, calamari and a bright tomato-basil sauce.'),
  ('Bbq Croaker Fish', 'Whole croaker, charcoal-grilled and glazed with our smoky house BBQ.'),
  ('Seapride Special Rice', 'Fragrant rice simmered with seafood stock, peppers and the day''s catch.'),
  ('Prawn Cocktail Salad', 'Chilled prawns, crisp leaves and a tangy cocktail dressing.')
) as v(n, descr)
where lower(btrim(i.name)) = lower(v.n);
