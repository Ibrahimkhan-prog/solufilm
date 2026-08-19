import Image from "next/image";

// Real stock photos matching the window film/glass niche - swapped for
// real installation photos once the client uploads real ones via Sanity.
// Cycles through a small set for variety instead of repeating one image.

const BEFORE_IMAGES = ["/images/glare-panel-before.jpg", "/images/gallery-extra-1.jpg"];
const AFTER_IMAGES = ["/images/tint-panel-after.jpg", "/images/gallery-extra-2.jpg"];

export default function GalleryTile({
  variant = "after",
  aspect = "aspect-[3/4]",
  index = 0,
}: {
  variant?: "before" | "after";
  aspect?: string;
  index?: number;
}) {
  const pool = variant === "before" ? BEFORE_IMAGES : AFTER_IMAGES;
  const src = pool[index % pool.length];

  return (
    <div className={`relative w-full ${aspect}`}>
      <Image
        src={src}
        alt={variant === "before" ? "Untreated window glass" : "Window with tint film applied"}
        fill
        className="object-cover"
      />
    </div>
  );
}
