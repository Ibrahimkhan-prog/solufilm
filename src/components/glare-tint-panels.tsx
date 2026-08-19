import Image from "next/image";
// Real stock photos matching the window film/glass niche - swapped for
// real installation photos once the client uploads real ones via Sanity.
// 6 unique before + 6 unique after images, so each of the 6 gallery
// cards gets a distinct pair instead of repeating the same photo.
const BEFORE_IMAGES = [
  "/images/glare-panel-before.jpg",
  "/images/gallery-before-2.jpg",
  "/images/gallery-before-3.jpg",
  "/images/gallery-before-4.jpg",
  "/images/gallery-before-5.jpg",
  "/images/gallery-before-6.jpg",
];
const AFTER_IMAGES = [
  "/images/tint-panel-after.jpg",
  "/images/gallery-extra-1.jpg",
  "/images/gallery-extra-2.jpg",
  "/images/gallery-after-4.jpg",
  "/images/gallery-after-5.jpg",
  "/images/gallery-after-6.jpg",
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
