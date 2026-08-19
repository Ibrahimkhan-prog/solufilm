import Image from "next/image";

// Real stock photos matching the window film/glass niche - swapped for
// real installation photos once the client uploads real ones via Sanity.
// Cycles through a small set so repeated cards on the same page don't
// all show the identical image.

const BEFORE_IMAGES = ["/images/glare-panel-before.jpg"];
const AFTER_IMAGES = [
  "/images/tint-panel-after.jpg",
  "/images/gallery-extra-1.jpg",
  "/images/gallery-extra-2.jpg",
];

export function GlarePanel({ index = 0 }: { index?: number }) {
  const src = BEFORE_IMAGES[index % BEFORE_IMAGES.length];
  return (
    <Image
      src={src}
      alt="Bright sunlight and glare through untreated glass"
      fill
      className="object-cover"
    />
  );
}

export function TintPanel({ index = 0 }: { index?: number }) {
  const src = AFTER_IMAGES[index % AFTER_IMAGES.length];
  return (
    <Image
      src={src}
      alt="Reflective tinted glass with reduced glare"
      fill
      className="object-cover"
    />
  );
}
