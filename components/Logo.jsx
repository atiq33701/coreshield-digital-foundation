import Link from "next/link";
export function ShieldMark({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 4 54 14v16c0 14.5-10.4 24.6-22 30C20.4 54.6 10 44.5 10 30V14L32 4Z" fill="#0E5A9C" />
      <path d="M32 11.5 47 18.2V29c0 10-7.2 16.9-15 21-7.8-4.1-15-11-15-21V18.2L32 11.5Z" fill="#0A1F36" />
      <path d="M22 25h20M22 31h20M22 37h20" stroke="#7DD3E8" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}
export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="CoreShield Solutions">
      <ShieldMark />
      <span className="leading-none">
        <span className={`block text-[1.35rem] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          Core<span className="text-glow">Shield</span>
        </span>
        <span className={`mt-1 block text-[0.6rem] font-bold tracking-[0.42em] ${light ? "text-white/70" : "text-body"}`}>SOLUTIONS</span>
      </span>
    </Link>
  );
}
