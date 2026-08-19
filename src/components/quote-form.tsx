"use client";

import { useState } from "react";
import { Plus, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import { SERVICE_AREAS } from "@/lib/site";

type WindowRow = {
  id: string;
  label: string;
  width: string;
  height: string;
  unit: "in" | "cm";
};

function newRow(n: number): WindowRow {
  return { id: crypto.randomUUID(), label: `Window ${n}`, width: "", height: "", unit: "in" };
}

const CONTACT_METHODS = ["Phone call", "Text", "Email"] as const;
const WINDOW_TYPES = ["Residential", "Commercial", "Decorative / Mirror", "Custom"] as const;

export default function QuoteForm({ serviceAreas }: { serviceAreas?: string[] }) {
  const areas = serviceAreas && serviceAreas.length > 0 ? serviceAreas : SERVICE_AREAS;

  const [mode, setMode] = useState<"full" | "callback">("full");
  const [windows, setWindows] = useState<WindowRow[]>([newRow(1)]);
  const [windowTypes, setWindowTypes] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  function addWindow() {
    setWindows((rows) => [...rows, newRow(rows.length + 1)]);
  }

  function removeWindow(id: string) {
    setWindows((rows) => (rows.length > 1 ? rows.filter((r) => r.id !== id) : rows));
  }

  function updateWindow(id: string, patch: Partial<WindowRow>) {
    setWindows((rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function toggleWindowType(type: string) {
    setWindowTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = new FormData(e.currentTarget);
    const payload =
      mode === "full"
        ? { mode, windows, windowTypes, ...Object.fromEntries(form) }
        : { mode, windowTypes, ...Object.fromEntries(form) };

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      const data = await res.json().catch(() => null);
      if (data && data.ok === false) {
        setStatus("error");
        return;
      }

      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-anthracite-line bg-anthracite-raised p-8 text-center">
        <CheckCircle2 size={32} strokeWidth={1.5} className="mx-auto text-navy-bright" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold text-off-white">
          Request received
        </h2>
        <p className="mt-2 text-silver max-w-sm mx-auto leading-relaxed">
          {mode === "full"
            ? "We'll review your window details and get back to you with pricing shortly."
            : "A member of the Solufilm team will call you back to go over your windows and book a visit."}
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="rounded-2xl border border-anthracite-line bg-anthracite-raised p-8 text-center">
        <AlertCircle size={32} strokeWidth={1.5} className="mx-auto text-red-400" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold text-off-white">
          Something went wrong
        </h2>
        <p className="mt-2 text-silver max-w-sm mx-auto leading-relaxed">
          Your request didn&apos;t go through. Please try again, or reach us
          directly by phone or text in the meantime.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center justify-center min-h-11 px-6 rounded-lg bg-navy text-off-white font-medium transition-[background-color,transform] hover:bg-navy-bright hover:scale-[1.02] active:scale-[0.96]"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-anthracite-line bg-anthracite-raised p-5 sm:p-8">
      <div
        role="tablist"
        aria-label="Quote request type"
        className="inline-flex rounded-lg border border-anthracite-line p-1 mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "full"}
          onClick={() => setMode("full")}
          className={`min-h-9 px-4 rounded-md text-sm font-medium transition-colors ${
            mode === "full" ? "bg-navy text-off-white" : "text-silver hover:text-off-white"
          }`}
        >
          Detailed quote
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "callback"}
          onClick={() => setMode("callback")}
          className={`min-h-9 px-4 rounded-md text-sm font-medium transition-colors ${
            mode === "callback" ? "bg-navy text-off-white" : "text-silver hover:text-off-white"
          }`}
        >
          Just request a callback
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {mode === "full" && (
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-off-white">
                Your windows
              </h3>
              <button
                type="button"
                onClick={addWindow}
                className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-lg border border-anthracite-line text-sm text-off-white/90 hover:border-navy-bright hover:text-off-white transition-colors active:scale-[0.96]"
              >
                <Plus size={15} strokeWidth={1.5} aria-hidden />
                Add window
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {windows.map((row, i) => (
                <div
                  key={row.id}
                  className="rounded-xl border border-anthracite-line p-4 grid gap-3 sm:grid-cols-[1.3fr_1fr_1fr_auto_auto] sm:items-end"
                >
                  <label className="text-sm text-silver">
                    Window label
                    <input
                      value={row.label}
                      onChange={(e) => updateWindow(row.id, { label: e.target.value })}
                      placeholder="e.g. Living room bay window"
                      className="mt-1 w-full min-h-10 rounded-lg bg-anthracite border border-anthracite-line px-3 text-off-white placeholder:text-silver/50 focus:border-navy-bright outline-none"
                    />
                  </label>
                  <label className="text-sm text-silver">
                    Width
                    <input
                      required
                      inputMode="decimal"
                      value={row.width}
                      onChange={(e) => updateWindow(row.id, { width: e.target.value })}
                      className="mt-1 w-full min-h-10 rounded-lg bg-anthracite border border-anthracite-line px-3 font-mono-data text-off-white focus:border-navy-bright outline-none"
                    />
                  </label>
                  <label className="text-sm text-silver">
                    Height
                    <input
                      required
                      inputMode="decimal"
                      value={row.height}
                      onChange={(e) => updateWindow(row.id, { height: e.target.value })}
                      className="mt-1 w-full min-h-10 rounded-lg bg-anthracite border border-anthracite-line px-3 font-mono-data text-off-white focus:border-navy-bright outline-none"
                    />
                  </label>
                  <label className="text-sm text-silver">
                    Unit
                    <select
                      value={row.unit}
                      onChange={(e) => updateWindow(row.id, { unit: e.target.value as "in" | "cm" })}
                      className="mt-1 w-full min-h-10 rounded-lg bg-anthracite border border-anthracite-line px-2 font-mono-data text-off-white focus:border-navy-bright outline-none"
                    >
                      <option value="in">in</option>
                      <option value="cm">cm</option>
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={() => removeWindow(row.id)}
                    disabled={windows.length === 1}
                    aria-label={`Remove ${row.label || `window ${i + 1}`}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-silver hover:text-off-white disabled:opacity-30 disabled:hover:text-silver transition-colors active:scale-[0.96]"
                  >
                    <Trash2 size={16} strokeWidth={1.5} aria-hidden />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <fieldset>
          <legend className="text-sm font-medium text-off-white mb-3">
            Window type (check all that apply)
          </legend>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {WINDOW_TYPES.map((type) => (
              <label
                key={type}
                className="inline-flex items-center gap-2.5 text-sm text-silver cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={windowTypes.includes(type)}
                  onChange={() => toggleWindowType(type)}
                  className="h-4 w-4 rounded accent-navy border-anthracite-line"
                />
                {type}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-silver">
            Address
            <input
              name="address"
              required
              className="mt-1 w-full min-h-11 rounded-lg bg-anthracite border border-anthracite-line px-3 text-off-white focus:border-navy-bright outline-none"
            />
          </label>
          <label className="text-sm text-silver">
            City / area
            <select
              name="city"
              required
              defaultValue=""
              className="mt-1 w-full min-h-11 rounded-lg bg-anthracite border border-anthracite-line px-3 text-off-white focus:border-navy-bright outline-none"
            >
              <option value="" disabled>
                Select an area
              </option>
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-silver">
            Full name
            <input
              name="name"
              required
              className="mt-1 w-full min-h-11 rounded-lg bg-anthracite border border-anthracite-line px-3 text-off-white focus:border-navy-bright outline-none"
            />
          </label>
          <label className="text-sm text-silver">
            Phone
            <input
              name="phone"
              type="tel"
              required
              className="mt-1 w-full min-h-11 rounded-lg bg-anthracite border border-anthracite-line px-3 text-off-white focus:border-navy-bright outline-none"
            />
          </label>
          {mode === "full" && (
            <label className="text-sm text-silver sm:col-span-2">
              Email (for your confirmation)
              <input
                name="email"
                type="email"
                required
                className="mt-1 w-full min-h-11 rounded-lg bg-anthracite border border-anthracite-line px-3 text-off-white focus:border-navy-bright outline-none"
              />
            </label>
          )}
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-off-white mb-3">
            Preferred contact method
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {CONTACT_METHODS.map((m, i) => (
              <label
                key={m}
                className="inline-flex items-center gap-2 min-h-10 px-3.5 rounded-lg border border-anthracite-line text-sm text-silver has-checked:border-navy-bright has-checked:text-off-white cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="preferredContact"
                  value={m}
                  defaultChecked={i === 0}
                  className="accent-navy"
                />
                {m}
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 px-6 rounded-lg bg-navy text-off-white font-medium transition-[background-color,transform] hover:bg-navy-bright hover:scale-[1.02] active:scale-[0.96] disabled:opacity-60"
        >
          {status === "submitting"
            ? "Sending..."
            : mode === "full"
              ? "Request my quote"
              : "Request a callback"}
        </button>
        <p className="text-xs text-silver/70 -mt-4">
          We don&apos;t publish pricing, you&apos;ll receive a quote tailored
          to these windows after we review your request.
        </p>
      </form>
    </div>
  );
}
