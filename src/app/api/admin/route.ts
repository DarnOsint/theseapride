import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isAuthenticated } from "@/lib/admin-auth";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";

function getSb() {
  return createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
}

type Body = Record<string, unknown>;

function str(value: unknown): string | null {
  return typeof value === "string" ? value.trim() : null;
}

function bool(value: unknown, fallback = false): boolean {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return fallback;
}

function int(value: unknown, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.trunc(n) : fallback;
}

function price(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function tags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET() {
  if (!(await isAuthenticated())) return fail("Unauthorized", 401);

  const sb = getSb();
  const [cats, items] = await Promise.all([
    sb.from("menu_categories").select("*").order("sort_order").order("name"),
    sb.from("menu_items").select("*").order("sort_order").order("name"),
  ]);

  if (cats.error) return fail(cats.error.message, 500);
  if (items.error) return fail(items.error.message, 500);

  return NextResponse.json({
    categories: cats.data ?? [],
    items: items.data ?? [],
  });
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) return fail("Unauthorized", 401);

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return fail("Invalid JSON body");
  }

  const action = str(body.action);
  const sb = getSb();

  try {
    if (action === "upsert_category") {
      const id = str(body.id);
      const name = str(body.name);
      if (!name) return fail("Category name is required");

      const row = {
        name,
        destination: str(body.destination) || "kitchen",
        tax_excluded: bool(body.tax_excluded, false),
        icon: str(body.icon),
        note: str(body.note),
        image_url: str(body.image_url),
        sort_order: int(body.sort_order),
        show_on_website: bool(body.show_on_website, true),
      };

      if (id) {
        const { error } = await sb.from("menu_categories").update(row).eq("id", id);
        if (error) return fail(error.message, 500);
      } else {
        const { error } = await sb.from("menu_categories").insert(row);
        if (error) return fail(error.message, 500);
      }
      return NextResponse.json({ success: true });
    }

    if (action === "delete_category") {
      const id = str(body.id);
      if (!id) return fail("Category id is required");

      const { count, error: countError } = await sb
        .from("menu_items")
        .select("*", { count: "exact", head: true })
        .eq("category_id", id);
      if (countError) return fail(countError.message, 500);
      if (count && count > 0) {
        return fail(
          `This section still has ${count} item${count === 1 ? "" : "s"}. Move or delete them first.`,
          409,
        );
      }

      const { error } = await sb.from("menu_categories").delete().eq("id", id);
      if (error) return fail(error.message, 500);
      return NextResponse.json({ success: true });
    }

    if (action === "upsert_item") {
      const id = str(body.id);
      const name = str(body.name);
      const categoryId = str(body.category_id);
      if (!name) return fail("Item name is required");
      if (!categoryId) return fail("Category is required");

      const row = {
        name,
        category_id: categoryId,
        price: price(body.price),
        is_available: bool(body.is_available, true),
        description: str(body.description),
        image_url: str(body.image_url),
        serves: str(body.serves),
        tags: tags(body.tags),
        is_featured: bool(body.is_featured, false),
        sort_order: int(body.sort_order),
        show_on_website: bool(body.show_on_website, true),
      };

      if (body.current_stock !== undefined && body.current_stock !== null && body.current_stock !== "") {
        Object.assign(row, { current_stock: Number(body.current_stock) });
      }

      if (id) {
        const { error } = await sb.from("menu_items").update(row).eq("id", id);
        if (error) return fail(error.message, 500);
      } else {
        const { error } = await sb.from("menu_items").insert(row);
        if (error) return fail(error.message, 500);
      }
      return NextResponse.json({ success: true });
    }

    if (action === "delete_item") {
      const id = str(body.id);
      if (!id) return fail("Item id is required");
      const { error } = await sb.from("menu_items").delete().eq("id", id);
      if (error) return fail(error.message, 500);
      return NextResponse.json({ success: true });
    }

    return fail("Unknown action");
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    return fail(message, 500);
  }
}
