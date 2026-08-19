import { GlarePanel, TintPanel } from "./glare-tint-panels";

export default function GalleryTile({
  variant = "after",
  aspect = "aspect-[3/4]",
}: {
  variant?: "before" | "after";
  aspect?: string;
}) {
  return (
    <div className={`relative w-full ${aspect}`}>
      {variant === "before" ? <GlarePanel /> : <TintPanel />}
    </div>
  );
}