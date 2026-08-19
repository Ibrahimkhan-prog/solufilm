// Placeholder "before/after" visuals used until real installation photos
// are ready. Built only from the approved brand tokens (anthracite,
// silver, off-white, navy) and their existing shades already used
// elsewhere on the site — no new hues.

export function GlarePanel() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-anthracite-raised via-anthracite-line to-silver/25">
      <svg className="absolute inset-0 h-full w-full opacity-15" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden>
        <g stroke="#F5F5F3" strokeWidth="1.5">
          <line x1="-20" y1="10" x2="420" y2="-70" />
          <line x1="-20" y1="80" x2="420" y2="0" />
          <line x1="-20" y1="150" x2="420" y2="70" />
          <line x1="-20" y1="220" x2="420" y2="140" />
          <line x1="-20" y1="290" x2="420" y2="210" />
          <line x1="-20" y1="360" x2="420" y2="280" />
        </g>
      </svg>
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 78% 18%, rgba(245,245,243,0.35), transparent 55%)" }}
        aria-hidden
      />
    </div>
  );
}

export function TintPanel() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-navy-dim via-navy to-anthracite-raised">
      <svg className="absolute inset-0 h-full w-full opacity-15" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden>
        <g stroke="#F5F5F3" strokeWidth="1.5">
          <line x1="-20" y1="10" x2="420" y2="-70" />
          <line x1="-20" y1="90" x2="420" y2="10" />
          <line x1="-20" y1="170" x2="420" y2="90" />
          <line x1="-20" y1="250" x2="420" y2="170" />
          <line x1="-20" y1="330" x2="420" y2="250" />
        </g>
      </svg>
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 22% 18%, rgba(79,126,147,0.4), transparent 55%)" }}
        aria-hidden
      />
    </div>
  );
}
