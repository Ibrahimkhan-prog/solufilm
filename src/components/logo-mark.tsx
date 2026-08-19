export default function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
    >
      <rect x="1" y="1" width="30" height="30" rx="7" stroke="#AEB4B8" strokeWidth="1.4" />
      <path d="M1 8h30" stroke="#AEB4B8" strokeWidth="1.2" opacity="0.5" />
      <path d="M16 1v30" stroke="#AEB4B8" strokeWidth="1.2" opacity="0.5" />
      <path
        d="M16 1h8a7 7 0 0 1 7 7v16a7 7 0 0 1-7 7h-8V1Z"
        fill="#3D6475"
      />
    </svg>
  );
}
