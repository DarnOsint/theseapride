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

interface CategoryMeta {
  displayName: string;
  icon: string;
  order: number;
}

const CATEGORY_META: Record<string, CategoryMeta> = {
  breakfast: { displayName: "Breakfast", icon: "☀", order: 10 },
  starters: { displayName: "Starters & Salads", icon: "◍", order: 20 },
  soups: { displayName: "Soups", icon: "◒", order: 30 },
  "african soups": { displayName: "African Soups", icon: "◉", order: 40 },
  "seafood platters": { displayName: "Seafood Platters", icon: "✦", order: 50 },
  "special grilles": { displayName: "From the Grill", icon: "❖", order: 60 },
  food: { displayName: "Chef's Catch", icon: "◇", order: 65 },
  rice: { displayName: "Rice", icon: "◈", order: 70 },
  pasta: { displayName: "Pasta", icon: "◌", order: 80 },
  wraps: { displayName: "Wraps & Sandwiches", icon: "◫", order: 90 },
  "finger food": { displayName: "Finger Food", icon: "✧", order: 100 },
  swallow: { displayName: "Swallow", icon: "◐", order: 110 },
  "sauces & dips": { displayName: "Sauces & Dips", icon: "◔", order: 120 },
  extras: { displayName: "Extras", icon: "＋", order: 130 },
  wine: { displayName: "Wine", icon: "♢", order: 200 },
  champagne: { displayName: "Champagne", icon: "✦", order: 210 },
  cognac: { displayName: "Cognac", icon: "◈", order: 220 },
  whiskey: { displayName: "Whiskey", icon: "◇", order: 230 },
  spirit: { displayName: "Spirits", icon: "◆", order: 240 },
  beer: { displayName: "Beer", icon: "◉", order: 250 },
  "soft drinks": { displayName: "Soft Drinks", icon: "○", order: 260 },
  juices: { displayName: "Juices", icon: "◍", order: 270 },
  water: { displayName: "Water", icon: "◌", order: 280 },
  henekien: { displayName: "Beer", icon: "◉", order: 255 },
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

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isAvailable(row: DbRow): boolean {
  if (row.is_available === false) return false;
  if (row.show_on_website === false) return false;
  const stock = row.current_stock;
  if (stock !== null && stock !== undefined && Number(stock) <= 0) return false;
  return true;
}

function mapItem(row: DbRow): MenuItem {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    price: num(row.price),
    description: text(row.description),
    image: text(row.image_url),
    categoryId: String(row.category_id ?? ""),
    available: isAvailable(row),
    featured: truthy(row.is_featured),
    serves: text(row.serves) || null,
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
    const items = itemRows
      .filter((row) => String(row.category_id) === String(cat.id))
      .map(mapItem)
      .filter((item) => item.available);

    if (items.length === 0) continue;

    categories.push({
      id: String(cat.id),
      name,
      displayName: meta?.displayName || titleCase(name),
      slug: slugify(meta?.displayName || name),
      icon: text(cat.icon) || meta?.icon || "◆",
      note: text(cat.note),
      image: text(cat.image_url),
      sortOrder: num(cat.sort_order, meta?.order ?? 500),
      items,
    });
  }

  return categories.sort(
    (a, b) => a.sortOrder - b.sortOrder || a.displayName.localeCompare(b.displayName),
  );
}

async function fetchMenu(): Promise<MenuCategory[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anon || !url.startsWith("http")) return [];

  try {
    const sb = createClient(url, anon, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const [cats, items] = await Promise.all([
      sb.from("menu_categories").select("*"),
      sb.from("menu_items").select("*"),
    ]);

    if (cats.error || items.error || !cats.data || !items.data) return [];

    return normalise(cats.data as unknown as DbRow[], items.data as unknown as DbRow[]);
  } catch {
    return [];
  }
}

export const getMenu = cache(fetchMenu);

export async function getFeatured(limit = 6): Promise<MenuItem[]> {
  const menu = await getMenu();
  const all = menu.flatMap((c) => c.items);
  const featured = all.filter((i) => i.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return [...featured, ...all.filter((i) => !featured.includes(i))].slice(0, limit);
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
