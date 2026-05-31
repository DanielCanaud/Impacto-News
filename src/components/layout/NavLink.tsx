"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
}

export default function NavLink({ href, label, onClick }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        "relative text-sm font-medium transition-colors duration-200",
        "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full",
        "after:origin-left after:scale-x-0 after:bg-brand-primary after:transition-transform after:duration-200",
        "hover:text-brand-primary hover:after:scale-x-100",
        isActive
          ? "text-brand-primary after:scale-x-100"
          : "text-neutral-800"
      )}
    >
      {label}
    </Link>
  );
}
