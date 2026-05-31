import Link from "next/link";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-1 select-none ${className}`}
      aria-label="Impacto News — página inicial"
    >
      <span
        className="w-1.5 h-8 bg-brand-primary rounded-sm"
        aria-hidden="true"
      />
      <span className="font-heading font-black text-xl text-neutral-900 leading-none">
        Impacto
        <span className="text-brand-primary">News</span>
      </span>
    </Link>
  );
}
