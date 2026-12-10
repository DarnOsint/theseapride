"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";
import { site } from "@/lib/site";

const fieldClass =
  "w-full rounded-xl border border-ink/15 bg-sand-50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 outline-none transition-colors focus:border-sea-500 focus:ring-2 focus:ring-sea-500/20";

export default function ReservationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    outlet: site.outlets[0].name,
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello ${site.name}! I'd like to reserve a table.`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Outlet: ${form.outlet}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`,
      form.message ? `Notes: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-ink/10 bg-sand-100 p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sea-500 text-sand-50">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-2xl text-ink">Almost there</h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
          WhatsApp should have opened with your reservation details. Send the message and we will
          confirm your table shortly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-sea-500 hover:text-sea-600"
        >
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={update}
            required
            placeholder="Your name"
            className={fieldClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={update}
            required
            placeholder="0800 000 0000"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={update}
            required
            className={fieldClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Time
          </label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={update}
            required
            className={fieldClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Guests
          </label>
          <select name="guests" value={form.guests} onChange={update} className={fieldClass}>
            {Array.from({ length: 12 }).map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} {i === 0 ? "guest" : "guests"}
              </option>
            ))}
            <option value="13+">13+ guests</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
          Outlet
        </label>
        <select name="outlet" value={form.outlet} onChange={update} className={fieldClass}>
          {site.outlets.map((o) => (
            <option key={o.name} value={o.name}>
              {o.name} — {o.area}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
          Special requests
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={update}
          rows={3}
          placeholder="Allergies, celebrations, seating preferences…"
          className={`${fieldClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-sand-50 transition-colors hover:bg-sea-600"
      >
        Request a table
        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      <p className="text-center text-xs text-ink-muted">
        We will confirm on WhatsApp. No payment required to reserve.
      </p>
    </form>
  );
}
