import { cache } from "react";
import { createClient } from "@supabase/supabase-js";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: string;
  available: boolean;
  featured: boolean;
  serves: string | null;
  tags: string[];
}

export interface MenuCategory {
  id: string;
  name: string;
  displayName: string;
  slug: string;
  icon: string;
  note: string;
  image: string;
  sortOrder: number;
  items: MenuItem[];
}

type DbRow = Record<string, unknown>;

const UNSPLASH = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const PHOTO = {
  breakfast: UNSPLASH("photo-1533089860892-a7c6f0a38266"),
  starters: UNSPLASH("photo-1546069901-ba9599a7e63c"),
  soups: UNSPLASH("photo-1547592166-23ac45744acd"),
  platters: UNSPLASH("photo-1604503468506-a8da13d82791"),
  grilles: UNSPLASH("photo-1544025162-d76694265947"),
  rice: UNSPLASH("photo-1512058564366-18510be2db19"),
  pasta: UNSPLASH("photo-1563379926898-05f4575a45d8"),
  wraps: UNSPLASH("photo-1615361200141-f45040a367be"),
  fingers: UNSPLASH("photo-1621996346565-e3dbc646d9a9"),
  sauces: UNSPLASH("photo-1476124369491-e7addf5db371"),
  extras: UNSPLASH("photo-1504674900247-0877df9cc836"),
  bar: UNSPLASH("photo-1514933651103-005eec06c04b"),
  seafood: UNSPLASH("photo-1559737558-2f5a35f4523b"),
  hero: UNSPLASH("photo-1559737558-2f5a35f4523b", 1800),
} as const;

interface CategoryMeta {
  displayName: string;
  icon: string;
  order: number;
  image: string;
  note?: string;
}

const CATEGORY_META: Record<string, CategoryMeta> = {
  breakfast: { displayName: "Breakfast", icon: "☀", order: 10, image: PHOTO.breakfast },
  starters: { displayName: "Starters & Salads", icon: "◍", order: 20, image: PHOTO.starters },
  soups: { displayName: "Soups", icon: "◒", order: 30, image: PHOTO.soups },
  "african soups": { displayName: "African Soups", icon: "◉", order: 40, image: PHOTO.soups },
  "seafood platters": { displayName: "Seafood Platters", icon: "✦", order: 50, image: PHOTO.platters },
  "special grilles": { displayName: "From the Grill", icon: "❖", order: 60, image: PHOTO.grilles },
  food: { displayName: "Chef's Catch", icon: "◇", order: 65, image: PHOTO.grilles },
  rice: { displayName: "Rice", icon: "◈", order: 70, image: PHOTO.rice },
  pasta: { displayName: "Pasta", icon: "◌", order: 80, image: PHOTO.pasta },
  wraps: { displayName: "Wraps & Sandwiches", icon: "◫", order: 90, image: PHOTO.wraps },
  "finger food": { displayName: "Finger Food", icon: "✧", order: 100, image: PHOTO.fingers },
  swallow: { displayName: "Swallow", icon: "◐", order: 110, image: PHOTO.rice },
  "sauces & dips": { displayName: "Sauces & Dips", icon: "◔", order: 120, image: PHOTO.sauces },
  extras: { displayName: "Extras", icon: "＋", order: 130, image: PHOTO.extras },
  wine: { displayName: "Wine", icon: "♢", order: 200, image: PHOTO.bar },
  champagne: { displayName: "Champagne", icon: "✦", order: 210, image: PHOTO.bar },
  cognac: { displayName: "Cognac", icon: "◈", order: 220, image: PHOTO.bar },
  whiskey: { displayName: "Whiskey", icon: "◇", order: 230, image: PHOTO.bar },
  spirit: { displayName: "Spirits", icon: "◆", order: 240, image: PHOTO.bar },
  beer: { displayName: "Beer", icon: "◉", order: 250, image: PHOTO.bar },
  "soft drinks": { displayName: "Soft Drinks", icon: "○", order: 260, image: PHOTO.bar },
  juices: { displayName: "Juices", icon: "◍", order: 270, image: PHOTO.bar },
  water: { displayName: "Water", icon: "◌", order: 280, image: PHOTO.bar },
  henekien: { displayName: "Beer", icon: "◉", order: 255, image: PHOTO.bar },
};

const HIDDEN_CATEGORIES = new Set(["delivery", "reservation", "takeaway", "fish"]);

function key(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function titleCase(name: string) {
  return name
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function num(value: unknown, fallback = 0): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function truthy(value: unknown): boolean {
  return value === true || value === "true";
}

function isAvailable(row: DbRow): boolean {
  if (row.is_available === false) return false;
  if (row.show_on_website === false) return false;
  const stock = row.current_stock;
  if (stock !== null && stock !== undefined && Number(stock) <= 0) return false;
  return true;
}

function mapItem(row: DbRow, metaImage: string, fallbackNote: string): MenuItem {
  const image =
    (typeof row.image_url === "string" && row.image_url.trim()) || metaImage;
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    price: num(row.price),
    description:
      (typeof row.description === "string" && row.description.trim()) || fallbackNote,
    image,
    categoryId: String(row.category_id ?? ""),
    available: isAvailable(row),
    featured: truthy(row.is_featured),
    serves: typeof row.serves === "string" ? row.serves : null,
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
  };
}

function normalise(categoryRows: DbRow[], itemRows: DbRow[]): MenuCategory[] {
  const categories: MenuCategory[] = [];

  for (const cat of categoryRows) {
    if (cat.show_on_website === false) continue;
    const name = String(cat.name ?? "").trim();
    const k = key(name);
    if (HIDDEN_CATEGORIES.has(k)) continue;

    const meta = CATEGORY_META[k];
    const note =
      (typeof cat.note === "string" && cat.note.trim()) ||
      meta?.note ||
      "";
    const image =
      (typeof cat.image_url === "string" && cat.image_url.trim()) ||
      meta?.image ||
      PHOTO.seafood;

    const items = itemRows
      .filter((row) => String(row.category_id) === String(cat.id))
      .map((row) => mapItem(row, image, note))
      .filter((item) => item.available);

    if (items.length === 0) continue;

    categories.push({
      id: String(cat.id),
      name,
      displayName: meta?.displayName || titleCase(name),
      slug: slugify(meta?.displayName || name),
      icon: (typeof cat.icon === "string" && cat.icon) || meta?.icon || "◆",
      note,
      image,
      sortOrder: num(cat.sort_order, meta?.order ?? 500),
      items,
    });
  }

  return categories.sort(
    (a, b) => a.sortOrder - b.sortOrder || a.displayName.localeCompare(b.displayName),
  );
}

const FALLBACK_CATEGORIES: MenuCategory[] = [
  {
    id: "fallback-platters",
    name: "Seafood Platters",
    displayName: "Seafood Platters",
    slug: "seafood-platters",
    icon: "✦",
    note: "Table-filling centrepieces built for sharing.",
    image: PHOTO.platters,
    sortOrder: 50,
    items: [
      {
        id: "f1",
        name: "Sea's Bounty Platter",
        price: 250000,
        description:
          "A table-filling spread of grilled lobster, prawns, crab and fish, finished with garlic butter and citrus.",
        image: PHOTO.platters,
        categoryId: "fallback-platters",
        available: true,
        featured: true,
        serves: "4–6",
        tags: [],
      },
      {
        id: "f2",
        name: "Cajun Seafood Boil",
        price: 70000,
        description:
          "Prawns, crab and shellfish boiled in a smoky Cajun broth, with corn and potatoes.",
        image: PHOTO.platters,
        categoryId: "fallback-platters",
        available: true,
        featured: true,
        serves: "2–3",
        tags: [],
      },
    ],
  },
  {
    id: "fallback-grilles",
    name: "Special GrilleS",
    displayName: "From the Grill",
    slug: "from-the-grill",
    icon: "❖",
    note: "Charcoal-fired fish and steaks, finished with smoke and citrus.",
    image: PHOTO.grilles,
    sortOrder: 60,
    items: [
      {
        id: "f3",
        name: "Bbq Croaker Fish",
        price: 20000,
        description:
          "Whole croaker, charcoal-grilled and glazed with our smoky house BBQ.",
        image: PHOTO.grilles,
        categoryId: "fallback-grilles",
        available: true,
        featured: true,
        serves: null,
        tags: [],
      },
    ],
  },
];

async function fetchMenu(): Promise<MenuCategory[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anon || !url.startsWith("http")) return FALLBACK_CATEGORIES;

  try {
    const sb = createClient(url, anon, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const [cats, items] = await Promise.all([
      sb.from("menu_categories").select("*"),
      sb.from("menu_items").select("*"),
    ]);

    if (cats.error || items.error || !cats.data || !items.data) {
      return FALLBACK_CATEGORIES;
    }

    const menu = normalise(
      cats.data as unknown as DbRow[],
      items.data as unknown as DbRow[],
    );
    return menu.length ? menu : FALLBACK_CATEGORIES;
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export const getMenu = cache(fetchMenu);

export async function getFeatured(limit = 6): Promise<MenuItem[]> {
  const menu = await getMenu();
  const all = menu.flatMap((c) => c.items);
  const featured = all.filter((i) => i.featured);
  if (featured.length >= limit) return featured.slice(0, limit);

  const byPreference = [
    "Sea's Bounty Platter",
    "Cajun Seafood Boil",
    "Italian Seafood Pasta",
    "Bbq Croaker Fish",
    "Seapride Special Rice",
    "Prawn Cocktail Salad",
  ];
  const picked: MenuItem[] = [...featured];
  for (const name of byPreference) {
    if (picked.length >= limit) break;
    const match = all.find(
      (i) => i.name.toLowerCase() === name.toLowerCase() && !picked.includes(i),
    );
    if (match) picked.push(match);
  }
  for (const item of all) {
    if (picked.length >= limit) break;
    if (!picked.includes(item)) picked.push(item);
  }
  return picked.slice(0, limit);
}

export async function getMenuCount() {
  const menu = await getMenu();
  return {
    categories: menu.length,
    dishes: menu.reduce((sum, c) => sum + c.items.length, 0),
  };
}

export function formatPrice(price: number): string {
  return `₦${Math.round(price).toLocaleString("en-NG")}`;
}

export const heroImage = PHOTO.hero;
export const categoryPhoto = (category: MenuCategory) => category.image;
