import Image from "next/image";

export default function PhotoPanel({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-anthracite-line ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" />
      <div
        className="absolute inset-0 bg-gradient-to-t from-anthracite/70 via-anthracite/10 to-transparent"
        aria-hidden
      />
      <span className="absolute bottom-3 left-3 rounded-full bg-anthracite/70 backdrop-blur px-2.5 py-1 text-[10px] font-medium text-silver/80">
        Placeholder photo
      </span>
    </div>
  );
}