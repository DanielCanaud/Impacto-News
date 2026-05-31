import { clsx } from "clsx";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      <div className="flex items-center gap-3">
        <span
          className="w-1 h-6 bg-brand-primary rounded-sm flex-shrink-0"
          aria-hidden="true"
        />
        <h2 className="font-heading font-black text-xl sm:text-2xl text-neutral-900">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-sm text-neutral-500 pl-4">{subtitle}</p>
      )}
    </div>
  );
}
