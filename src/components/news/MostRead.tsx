import Link from "next/link";
import Image from "next/image";
import type { NewsArticle } from "@/types/news";
import CategoryBadge from "@/components/ui/CategoryBadge";
import SectionTitle from "@/components/ui/SectionTitle";
import { formatRelativeDate } from "@/lib/formatters";

interface MostReadProps {
  articles: NewsArticle[];
}

export default function MostRead({ articles }: MostReadProps) {
  return (
    <aside aria-label="Mais lidas" className="flex flex-col gap-4">
      <SectionTitle title="Mais lidas" />

      <ol className="flex flex-col gap-3">
        {articles.map((article, index) => (
          <li key={article.id}>
            <Link
              href={`/noticias/${article.slug}`}
              className="group flex gap-3 p-3 rounded-xl border border-neutral-200 hover:border-neutral-300 bg-white hover:shadow-sm transition-all duration-200"
            >
              <span
                className="font-heading font-black text-2xl text-neutral-200 leading-none w-6 flex-shrink-0 group-hover:text-brand-light transition-colors duration-200"
                aria-hidden="true"
              >
                {index + 1}
              </span>

              <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                <CategoryBadge category={article.category} />
                <h3 className="font-heading font-bold text-sm text-neutral-900 leading-snug line-clamp-2 group-hover:text-brand-primary transition-colors duration-200">
                  {article.title}
                </h3>
                <span className="text-xs text-neutral-400">
                  {formatRelativeDate(article.publishedAt)}
                </span>
              </div>

              <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}
