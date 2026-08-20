"use client";

import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CompareSliderProps = {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  /** initial / resting handle position, 0-100 */
  initial?: number;
  className?: string;
  /** card framing (rounded corners + border) vs edge-to-edge hero use */
  framed?: boolean;
  /** aspect ratio class, e.g. "aspect-[4/3]" */
  aspect?: string;
  /** dark gradient scrim at the bottom, for overlaid hero text */
  scrim?: boolean;
};

export default function CompareSlider({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "With Solufilm",
  initial = 50,
  className = "",
  framed = true,
  aspect = "aspect-[4/3]",
  scrim = false,
}: CompareSliderProps) {
  const [pos, setPos] = useState(initial);
  const trackRef = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  // Pointer capture, set on the initial touch/click, guarantees this
  // element keeps receiving move events for that specific finger even
  // during a fast swipe - without it, quick touch drags can momentarily
  // fall behind or desync from the actual finger position on some
  // mobile browsers.
  function onPointerDown(e: React.PointerEvent) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  }

  // Pointer Events already unify mouse and touch: pointermove fires on
  // every mouse move regardless of button state (i.e. plain hovering),
  // while on touch it only fires while a finger is down and moving,
  // touch has no hover concept. So one handler gives us "follow the
  // cursor" on desktop and "drag to reveal" on touch for free, with no
  // separate mouse/touch branches and no click-and-hold state to manage.
  function onPointerMove(e: React.PointerEvent) {
    setFromClientX(e.clientX);
  }

  function onPointerLeave() {
    // Keep last position instead of snapping to center - resetting felt jarring near the edges
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
    if (e.key === "Home") setPos(0);
    if (e.key === "End") setPos(100);
  }

  return (
    <div
      ref={trackRef}
      className={`relative ${aspect} w-full select-none overflow-hidden touch-none cursor-ew-resize ${
        framed
          ? "rounded-2xl border border-anthracite-line outline outline-1 outline-white/10 -outline-offset-1"
          : ""
      } ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* Before (base layer, full box) */}
      <div className="absolute inset-0">{before}</div>

      {/* After, revealed from the right edge up to the handle position */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        {after}
      </div>

      {scrim && (
        <div
          className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/35 to-transparent"
          aria-hidden
        />
      )}

      <div className="pointer-events-none absolute left-4 top-4 rounded-md bg-anthracite/70 px-2.5 py-1 text-xs font-medium text-off-white/80 backdrop-blur">
        {beforeLabel}
      </div>
      <div className="pointer-events-none absolute right-4 top-4 rounded-md bg-navy/70 px-2.5 py-1 text-xs font-medium text-off-white backdrop-blur">
        {afterLabel}
      </div>

      {/* Seam: a soft blurred band feathers the transition instead of a
          razor clip-path edge, with a hairline for precision underneath */}
      <div
        className="pointer-events-none absolute inset-y-0 w-10 -translate-x-1/2 backdrop-blur-[2px]"
        style={{
          left: `${pos}%`,
          background:
            "linear-gradient(90deg, transparent, rgba(245,245,243,0.12) 45%, rgba(245,245,243,0.12) 55%, transparent)",
          maskImage: "linear-gradient(90deg, transparent, black 35%, black 65%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 35%, black 65%, transparent)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-off-white/60"
        style={{ left: `${pos}%` }}
        aria-hidden
      />

      {/* Handle - purely visual + the keyboard focus target. It doesn't
          need to catch pointer events itself since the whole track
          already tracks the cursor; pointer-events-none here guarantees
          it can never block hover tracking at its own position. */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Move the cursor, or use arrow keys, to compare before and after"
        aria-valuenow={Math.round(pos)}
        aria-valuemin={0}
        aria-valuemax={100}
        onKeyDown={onKeyDown}
        style={{ left: `${pos}%`, top: "50%" }}
        className="pointer-events-none absolute -translate-y-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-off-white/70 bg-anthracite text-off-white shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy-bright"
      >
        <ChevronLeft size={13} strokeWidth={2} className="-mr-1" aria-hidden />
        <ChevronRight size={13} strokeWidth={2} className="-ml-1" aria-hidden />
      </div>
    </div>
  );
}
