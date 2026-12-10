"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Star,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  X,
  Check,
  ExternalLink,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  destination: string | null;
  tax_excluded: boolean;
  icon: string | null;
  note: string | null;
  image_url: string | null;
  sort_order: number;
  show_on_website: boolean;
}

interface Item {
  id: string;
  name: string;
  price: number;
  is_available: boolean;
  category_id: string;
  current_stock: number | null;
  description: string | null;
  image_url: string | null;
  serves: string | null;
  tags: string[] | null;
  is_featured: boolean;
  sort_order: number;
  show_on_website: boolean;
}

type Payload = Record<string, unknown>;

async function request(action: string, data: Payload = {}) {
  const res = await fetch("/api/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...data }),
  });
  const json = (await res.json()) as { error?: string; success?: boolean };
  if (!res.ok) throw new Error(json.error || "Request failed");
  return json;
}

export default function MenuEditorPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);

  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showHidden, setShowHidden] = useState(true);

  const [catModal, setCatModal] = useState<{ open: boolean; editing: Category | null }>({
    open: false,
    editing: null,
  });
  const [itemModal, setItemModal] = useState<{ open: boolean; editing: Item | null }>({
    open: false,
    editing: null,
  });

  const notify = useCallback((text: string, error = false) => {
    setToast({ text, error });
    window.setTimeout(() => setToast(null), 3500);
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin");
      const json = (await res.json()) as {
        categories?: Category[];
        items?: Item[];
        error?: string;
      };
      if (!res.ok) throw new Error(json.error || "Failed to load menu");
      setCategories(json.categories ?? []);
      setItems(json.items ?? []);
      setSelectedCat((current) => current ?? json.categories?.[0]?.id ?? null);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to load menu", true);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const counts = useMemo(() => {
    const byCat = new Map<string, number>();
    for (const item of items) {
      byCat.set(item.category_id, (byCat.get(item.category_id) ?? 0) + 1);
    }
    return byCat;
  }, [items]);

  const activeCategory = categories.find((c) => c.id === selectedCat) ?? null;

  const visibleItems = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items
      .filter((i) => (selectedCat ? i.category_id === selectedCat : true))
      .filter((i) => (showHidden ? true : i.show_on_website))
      .filter((i) => (term ? i.name.toLowerCase().includes(term) : true))
      .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name));
  }, [items, selectedCat, search, showHidden]);

  async function quickToggle(
    item: Item,
    field: "is_available" | "is_featured" | "show_on_website",
  ) {
    setBusy(true);
    try {
      await request("upsert_item", {
        id: item.id,
        name: item.name,
        category_id: item.category_id,
        price: item.price,
        is_available: item.is_available,
        description: item.description,
        image_url: item.image_url,
        serves: item.serves,
        tags: item.tags,
        is_featured: item.is_featured,
        sort_order: item.sort_order,
        show_on_website: item.show_on_website,
        ...{ [field]: !item[field] },
      });
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, [field]: !item[field] } : i)),
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : "Update failed", true);
    } finally {
      setBusy(false);
    }
  }

  async function quickToggleCategory(cat: Category) {
    setBusy(true);
    try {
      await request("upsert_category", { ...cat, show_on_website: !cat.show_on_website });
      setCategories((prev) =>
        prev.map((c) => (c.id === cat.id ? { ...c, show_on_website: !cat.show_on_website } : c)),
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : "Update failed", true);
    } finally {
      setBusy(false);
    }
  }

  async function deleteItem(item: Item) {
    if (!window.confirm(`Delete "${item.name}"? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await request("delete_item", { id: item.id });
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      notify("Item deleted");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Delete failed", true);
    } finally {
      setBusy(false);
    }
  }

  async function deleteCategory(cat: Category) {
    if (!window.confirm(`Delete the "${cat.name}" section?`)) return;
    setBusy(true);
    try {
      await request("delete_category", { id: cat.id });
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      if (selectedCat === cat.id) setSelectedCat(null);
      notify("Section deleted");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Delete failed", true);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-24 text-sand-200">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading menu…
      </div>
    );
  }

  return (
    <div className="max-w-7xl">
      {toast && (
        <div
          className={`fixed right-6 top-20 z-[60] flex items-center gap-2 rounded-xl border px-4 py-3 text-sm shadow-xl ${
            toast.error
              ? "border-red-400/30 bg-red-500/15 text-red-200"
              : "border-sea-400/30 bg-sea-500/15 text-sea-100"
          }`}
        >
          {toast.error ? <X className="h-4 w-4" /> : <Check className="h-4 w-4" />}
          {toast.text}
        </div>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white">Menu editor</h1>
          <p className="mt-1 text-sm text-sand-200/60">
            {items.length} dishes in {categories.length} sections · prices and availability sync
            live to the public site.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-sand-100 transition-colors hover:border-sea-400"
          >
            View menu <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setCatModal({ open: true, editing: null })}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-sand-50 transition-colors hover:bg-white/15"
          >
            <Plus className="h-3.5 w-3.5" /> New section
          </button>
          <button
            type="button"
            onClick={() => setItemModal({ open: true, editing: null })}
            className="inline-flex items-center gap-1.5 rounded-full bg-sea-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sea-400"
          >
            <Plus className="h-3.5 w-3.5" /> New dish
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Category rail */}
        <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-sand-200/50">
            Sections
          </p>
          <div className="max-h-[calc(100vh-220px)] space-y-1 overflow-y-auto pr-1">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`group flex items-center gap-1 rounded-xl px-2 py-2 transition-colors ${
                  selectedCat === cat.id ? "bg-sea-500/20" : "hover:bg-white/5"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      cat.show_on_website ? "bg-sea-400" : "bg-sand-200/20"
                    }`}
                  />
                  <span
                    className={`truncate text-sm ${
                      selectedCat === cat.id ? "text-white" : "text-sand-100/80"
                    }`}
                  >
                    {cat.name}
                  </span>
                  <span className="ml-auto shrink-0 text-[11px] text-sand-200/40">
                    {counts.get(cat.id) ?? 0}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setCatModal({ open: true, editing: cat })}
                  className="shrink-0 text-sand-200/30 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
                  aria-label={`Edit ${cat.name}`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Items */}
        <section className="min-w-0">
          {activeCategory ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-2xl text-white">{activeCategory.name}</h2>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        activeCategory.destination === "bar"
                          ? "bg-blue-500/15 text-blue-300"
                          : "bg-red-500/15 text-red-300"
                      }`}
                    >
                      {activeCategory.destination === "bar" ? "Bar" : "Kitchen"}
                    </span>
                    {!activeCategory.show_on_website && (
                      <span className="rounded-full bg-sand-200/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-sand-200/60">
                        Hidden
                      </span>
                    )}
                  </div>
                  {activeCategory.note && (
                    <p className="mt-1 max-w-lg text-sm text-sand-200/60">{activeCategory.note}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => quickToggleCategory(activeCategory)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-sand-100 transition-colors hover:border-sea-400"
                  >
                    {activeCategory.show_on_website ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                    {activeCategory.show_on_website ? "On site" : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCatModal({ open: true, editing: activeCategory })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-sand-100 transition-colors hover:border-sea-400"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(activeCategory)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-400/20 px-3 py-1.5 text-xs text-red-300 transition-colors hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="relative min-w-[220px] flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sand-200/40" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search dishes…"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-sand-200/30 focus:border-sea-400 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowHidden((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                    showHidden
                      ? "border-sea-400/30 bg-sea-500/10 text-sea-200"
                      : "border-white/10 text-sand-200/50"
                  }`}
                >
                  {showHidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {showHidden ? "Showing hidden" : "Public only"}
                </button>
              </div>

              {visibleItems.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-white/10 py-16 text-center text-sm text-sand-200/40">
                  No dishes here yet.
                  <button
                    type="button"
                    onClick={() => setItemModal({ open: true, editing: null })}
                    className="ml-1 font-semibold text-sea-300 hover:text-sea-200"
                  >
                    Add the first one.
                  </button>
                </div>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleItems.map((item) => (
                    <article
                      key={item.id}
                      className={`flex flex-col rounded-2xl border bg-white/[0.03] p-3 transition-colors ${
                        item.show_on_website ? "border-white/10" : "border-dashed border-white/10 opacity-70"
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white/5">
                          {item.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={item.image_url}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center font-display text-lg text-sand-200/30">
                              {item.name.charAt(0)}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="truncate text-sm font-medium text-white">{item.name}</h3>
                            <span className="shrink-0 text-sm font-semibold text-sea-300">
                              ₦{Number(item.price).toLocaleString()}
                            </span>
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {item.is_featured && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                                <Star className="h-2.5 w-2.5 fill-current" /> Featured
                              </span>
                            )}
                            {!item.is_available && (
                              <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-semibold text-red-300">
                                Unavailable
                              </span>
                            )}
                            {!item.show_on_website && (
                              <span className="rounded-full bg-sand-200/10 px-2 py-0.5 text-[10px] font-semibold text-sand-200/60">
                                Hidden
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5">
                        <div className="flex items-center gap-1">
                          <IconToggle
                            label="Available"
                            active={item.is_available}
                            onClick={() => quickToggle(item, "is_available")}
                          />
                          <IconToggle
                            label="Featured"
                            active={item.is_featured}
                            onClick={() => quickToggle(item, "is_featured")}
                            icon={<Star className="h-3.5 w-3.5" />}
                          />
                          <IconToggle
                            label="On site"
                            active={item.show_on_website}
                            onClick={() => quickToggle(item, "show_on_website")}
                            icon={item.show_on_website ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                          />
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setItemModal({ open: true, editing: item })}
                            className="rounded-lg p-1.5 text-sand-200/50 transition-colors hover:bg-white/5 hover:text-white"
                            aria-label={`Edit ${item.name}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteItem(item)}
                            className="rounded-lg p-1.5 text-sand-200/50 transition-colors hover:bg-red-500/10 hover:text-red-300"
                            aria-label={`Delete ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center text-sm text-sand-200/40">
              Choose a section on the left, or create a new one.
            </div>
          )}
        </section>
      </div>

      {busy && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-xs text-sand-100 backdrop-blur">
          Saving…
        </div>
      )}

      {catModal.open && (
        <CategoryModal
          editing={catModal.editing}
          onClose={() => setCatModal({ open: false, editing: null })}
          onSaved={async () => {
            setCatModal({ open: false, editing: null });
            await load();
            notify("Section saved");
          }}
          notify={notify}
        />
      )}

      {itemModal.open && (
        <ItemModal
          editing={itemModal.editing}
          categories={categories}
          defaultCategoryId={selectedCat ?? categories[0]?.id ?? ""}
          onClose={() => setItemModal({ open: false, editing: null })}
          onSaved={async () => {
            setItemModal({ open: false, editing: null });
            await load();
            notify("Dish saved");
          }}
          notify={notify}
        />
      )}
    </div>
  );
}

function IconToggle({
  label,
  active,
  onClick,
  icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={`rounded-lg p-1.5 transition-colors ${
        active ? "text-sea-300" : "text-sand-200/25 hover:text-sand-200/60"
      }`}
    >
      {icon ?? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
          <circle cx="12" cy="12" r="9" />
          {active && <path d="M8 12l2.5 2.5L16 9" strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
      )}
    </button>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-sand-200/30 focus:border-sea-400 focus:outline-none";
const labelClass = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-sand-200/50";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
      <div className="my-6 w-full max-w-lg rounded-3xl border border-white/10 bg-[#0f1d1b] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h3 className="font-display text-xl text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-sand-200/50 hover:bg-white/5 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function ImageField({
  value,
  onChange,
  notify,
}: {
  value: string;
  onChange: (url: string) => void;
  notify: (text: string, error?: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || "Upload failed");
      onChange(json.url);
      notify("Image uploaded to R2");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Upload failed", true);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <span className={labelClass}>Photo</span>
      <div className="flex items-center gap-3">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-sand-200/30">
              <ImagePlus className="h-6 w-6" />
            </span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-sand-100 hover:border-sea-400 disabled:opacity-50"
          >
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
            {uploading ? "Uploading…" : "Upload to R2"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-left text-[11px] text-sand-200/40 hover:text-red-300"
            >
              Remove photo
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-sand-100"
    >
      {label}
      <span
        className={`relative h-5 w-9 rounded-full transition-colors ${
          checked ? "bg-sea-500" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? "left-0.5 translate-x-4" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}

function CategoryModal({
  editing,
  onClose,
  onSaved,
  notify,
}: {
  editing: Category | null;
  onClose: () => void;
  onSaved: () => void;
  notify: (text: string, error?: boolean) => void;
}) {
  const [form, setForm] = useState({
    name: editing?.name ?? "",
    destination: editing?.destination ?? "kitchen",
    tax_excluded: editing?.tax_excluded ?? false,
    icon: editing?.icon ?? "",
    note: editing?.note ?? "",
    image_url: editing?.image_url ?? "",
    sort_order: editing?.sort_order ?? 0,
    show_on_website: editing?.show_on_website ?? true,
  });
  const [saving, setSaving] = useState(false);

  async function save() {
    if (!form.name.trim()) return notify("Category name is required", true);
    setSaving(true);
    try {
      await request("upsert_category", { id: editing?.id, ...form });
      onSaved();
    } catch (err) {
      notify(err instanceof Error ? err.message : "Save failed", true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={editing ? "Edit section" : "New section"} onClose={onClose}>
      <div className="space-y-4">
        <Field label="Name">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
            placeholder="e.g. Seafood Platters"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Routes to">
            <select
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className={inputClass}
            >
              <option value="kitchen">Kitchen</option>
              <option value="bar">Bar</option>
            </select>
          </Field>
          <Field label="Sort order">
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Icon (optional)">
            <input
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              className={inputClass}
              placeholder="✦"
            />
          </Field>
          <Field label="Note">
            <input
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className={inputClass}
              placeholder="Short line for the menu"
            />
          </Field>
        </div>
        <ImageField
          value={form.image_url}
          onChange={(url) => setForm({ ...form, image_url: url })}
          notify={notify}
        />
        <div className="grid gap-2 sm:grid-cols-2">
          <Toggle
            label="Show on website"
            checked={form.show_on_website}
            onChange={(v) => setForm({ ...form, show_on_website: v })}
          />
          <Toggle
            label="Tax excluded"
            checked={form.tax_excluded}
            onChange={(v) => setForm({ ...form, tax_excluded: v })}
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 px-4 py-2.5 text-sm text-sand-100 hover:border-white/30"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sea-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sea-400 disabled:opacity-50"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saving ? "Saving…" : "Save section"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

function ItemModal({
  editing,
  categories,
  defaultCategoryId,
  onClose,
  onSaved,
  notify,
}: {
  editing: Item | null;
  categories: Category[];
  defaultCategoryId: string;
  onClose: () => void;
  onSaved: () => void;
  notify: (text: string, error?: boolean) => void;
}) {
  const [form, setForm] = useState({
    name: editing?.name ?? "",
    category_id: editing?.category_id ?? defaultCategoryId,
    price: editing ? String(editing.price) : "",
    description: editing?.description ?? "",
    serves: editing?.serves ?? "",
    tags: (editing?.tags ?? []).join(", "),
    image_url: editing?.image_url ?? "",
    sort_order: editing?.sort_order ?? 0,
    current_stock: editing?.current_stock != null ? String(editing.current_stock) : "",
    is_available: editing?.is_available ?? true,
    is_featured: editing?.is_featured ?? false,
    show_on_website: editing?.show_on_website ?? true,
  });
  const [saving, setSaving] = useState(false);

  async function save() {
    if (!form.name.trim()) return notify("Dish name is required", true);
    if (!form.category_id) return notify("Choose a section", true);
    if (form.price === "") return notify("Price is required", true);
    setSaving(true);
    try {
      await request("upsert_item", {
        id: editing?.id,
        name: form.name,
        category_id: form.category_id,
        price: Number(form.price),
        description: form.description,
        serves: form.serves,
        tags: form.tags,
        image_url: form.image_url,
        sort_order: form.sort_order,
        current_stock: form.current_stock,
        is_available: form.is_available,
        is_featured: form.is_featured,
        show_on_website: form.show_on_website,
      });
      onSaved();
    } catch (err) {
      notify(err instanceof Error ? err.message : "Save failed", true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={editing ? "Edit dish" : "New dish"} onClose={onClose}>
      <div className="space-y-4">
        <Field label="Dish name">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
            placeholder="e.g. Sea's Bounty Platter"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Section">
            <select
              value={form.category_id}
              onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              className={inputClass}
            >
              <option value="">Select…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Price (₦)">
            <input
              type="number"
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className={inputClass}
              placeholder="0"
            />
          </Field>
        </div>
        <Field label="Description">
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className={`${inputClass} resize-none`}
            placeholder="What makes this dish special?"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Serves (optional)">
            <input
              value={form.serves}
              onChange={(e) => setForm({ ...form, serves: e.target.value })}
              className={inputClass}
              placeholder="2–3"
            />
          </Field>
          <Field label="Sort order">
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Tags (comma separated)">
            <input
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              className={inputClass}
              placeholder="spicy, sharing"
            />
          </Field>
          <Field label="Stock (optional)">
            <input
              type="number"
              value={form.current_stock}
              onChange={(e) => setForm({ ...form, current_stock: e.target.value })}
              className={inputClass}
              placeholder="Leave blank to ignore"
            />
          </Field>
        </div>
        <ImageField
          value={form.image_url}
          onChange={(url) => setForm({ ...form, image_url: url })}
          notify={notify}
        />
        <div className="grid gap-2 sm:grid-cols-3">
          <Toggle
            label="Available"
            checked={form.is_available}
            onChange={(v) => setForm({ ...form, is_available: v })}
          />
          <Toggle
            label="Featured"
            checked={form.is_featured}
            onChange={(v) => setForm({ ...form, is_featured: v })}
          />
          <Toggle
            label="On website"
            checked={form.show_on_website}
            onChange={(v) => setForm({ ...form, show_on_website: v })}
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 px-4 py-2.5 text-sm text-sand-100 hover:border-white/30"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sea-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sea-400 disabled:opacity-50"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saving ? "Saving…" : "Save dish"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
