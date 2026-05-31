import { clsx } from "clsx";
import type { Category } from "@/types/news";

export type CategoryFilter = Category | "Todas";

const CATEGORIES: CategoryFilter[] = [
  "Todas",
  "Política",
  "Economia",
  "Tecnologia",
  "Esportes",
  "Saúde",
  "Mundo",
  "Cultura",
];

interface CategoryBarProps {
  active: CategoryFilter;
  onChange: (category: CategoryFilter) => void;
  counts?: Partial<Record<CategoryFilter, number>>;
}

export default function CategoryBar({
  active,
  onChange,
  counts,
}: CategoryBarProps) {
  return (
    <div className="w-full bg-white border-b border-neutral-200 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-3"
          role="tablist"
          aria-label="Filtrar por categoria"
        >
          {CATEGORIES.map((category) => {
            const isActive = active === category;
            const count = counts?.[category];

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChange(category)}
                className={clsx(
                  "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium",
                  "whitespace-nowrap transition-all duration-200 flex-shrink-0",
                  "focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1",
                  
                  isActive
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                )}
              >
                {category}
                {count !== undefined && (
                  <span
                    className={clsx(
                      "text-xs px-1.5 py-0.5 rounded-full font-semibold",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-neutral-200 text-neutral-500"
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
