import { clsx } from "clsx";
import type { Category } from "@/types/news";


const CATEGORY_COLORS: Record<Category, string> = {
  Política: "bg-blue-100 text-blue-800",
  Economia: "bg-emerald-100 text-emerald-800",
  Tecnologia: "bg-violet-100 text-violet-800",
  Esportes: "bg-orange-100 text-orange-800",
  Saúde: "bg-teal-100 text-teal-800",
  Mundo: "bg-sky-100 text-sky-800",
  Cultura: "bg-pink-100 text-pink-800",
};

interface CategoryBadgeProps {
  category: Category;
  className?: string;
  variant?: "soft" | "solid";
}

export default function CategoryBadge({
  category,
  className = "",
  variant = "soft",
}: CategoryBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-block text-2xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm",
        variant === "soft" && CATEGORY_COLORS[category],
        variant === "solid" && "bg-brand-primary text-white",
        className
      )}
    >
      {category}
    </span>
  );
}
