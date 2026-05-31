import { HeroSkeleton, NewsGridSkeleton } from "@/components/ui/Skeleton";


export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Carregando conteúdo">
      <HeroSkeleton />

      <div className="w-full bg-white border-b border-neutral-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-8 rounded-full bg-neutral-200 animate-pulse flex-shrink-0"
              style={{ width: `${60 + i * 10}px` }}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      <NewsGridSkeleton />
    </div>
  );
}
