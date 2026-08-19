import Image from "next/image";

// Real stock photos matching the window film/glass niche - swapped for
// real installation photos once the client uploads real before/after
// pairs via Sanity Studio. Sourced from Unsplash (free commercial license).

export function GlarePanel() {
  return (
    <Image
      src="/images/glare-panel-before.jpg"
      alt="Bright sunlight and glare through untreated glass"
      fill
      className="object-cover"
    />
  );
}

export function TintPanel() {
  return (
    <Image
      src="/images/tint-panel-after.jpg"
      alt="Reflective tinted glass with reduced glare"
      fill
      className="object-cover"
    />
  );
}
