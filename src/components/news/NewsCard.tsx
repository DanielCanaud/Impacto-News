import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import type { NewsArticle } from "@/types/news";
import CategoryBadge from "@/components/ui/CategoryBadge";
import { formatRelativeDate, formatReadingTime } from "@/lib/formatters";

interface NewsCardProps {
  article: NewsArticle;
  
  variant?: "vertical" | "horizontal";
  className?: string;
  imagePriority?: boolean;
}

export default function NewsCard({
  article,
  variant = "vertical",
  className = "",
  imagePriority = false,
}: NewsCardProps) {
  if (variant === "horizontal") {
    return (
      <HorizontalCard
        article={article}
        className={className}
        imagePriority={imagePriority}
      />
    );
  }

  return (
    <VerticalCard
      article={article}
      className={className}
      imagePriority={imagePriority}
    />
  );
}


interface CardProps {
  article: NewsArticle;
  className?: string;
  imagePriority?: boolean;
}

function VerticalCard({ article, className, imagePriority }: CardProps) {
  return (
    <article
      className={clsx(
        "group flex flex-col bg-white rounded-xl overflow-hidden",
        "border border-neutral-200 hover:border-neutral-300",
        "shadow-sm hover:shadow-md transition-all duration-300",
        className
      )}
    >
      <Link
        href={`/noticias/${article.slug}`}
        className="block relative w-full aspect-video overflow-hidden flex-shrink-0"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={article.imageUrl}
          alt={article.imageAlt}
          fill
          priority={imagePriority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-col flex-1 p-4 sm:p-5 gap-3">
        <CategoryBadge category={article.category} />

        <Link href={`/noticias/${article.slug}`}>
          <h3
            className={clsx(
              "font-heading font-bold text-base sm:text-lg text-neutral-900 leading-snug",
              "line-clamp-3 group-hover:text-brand-primary transition-colors duration-200"
            )}
          >
            {article.title}
          </h3>
        </Link>

        <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2 flex-1">
          {article.summary}
        </p>

        <footer className="flex items-center justify-between pt-3 border-t border-neutral-100 mt-auto">
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0"
              aria-hidden="true"
            >
              <span className="text-brand-primary text-2xs font-bold">
                {article.author.name.charAt(0)}
              </span>
            </div>
            <span className="text-xs text-neutral-500 font-medium truncate max-w-[100px]">
              {article.author.name}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-neutral-400 flex-shrink-0">
            <span>{formatRelativeDate(article.publishedAt)}</span>
            {article.readingTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{formatReadingTime(article.readingTime)}</span>
              </>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
}


function HorizontalCard({ article, className, imagePriority }: CardProps) {
  return (
    <article
      className={clsx(
        "group flex gap-4 bg-white rounded-xl overflow-hidden",
        "border border-neutral-200 hover:border-neutral-300",
        "shadow-sm hover:shadow-md transition-all duration-300 p-3",
        className
      )}
    >
      <Link
        href={`/noticias/${article.slug}`}
        className="relative w-28 h-20 sm:w-36 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={article.imageUrl}
          alt={article.imageAlt}
          fill
          priority={imagePriority}
          sizes="(max-width: 640px) 112px, 144px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-col justify-between flex-1 min-w-0 py-1">
        <div className="space-y-1.5">
          <CategoryBadge category={article.category} />
          <Link href={`/noticias/${article.slug}`}>
            <h3
              className={clsx(
                "font-heading font-bold text-sm text-neutral-900 leading-snug",
                "line-clamp-2 group-hover:text-brand-primary transition-colors duration-200"
              )}
            >
              {article.title}
            </h3>
          </Link>
        </div>

        <div className="flex items-center gap-2 text-xs text-neutral-400 mt-2">
          <span>{formatRelativeDate(article.publishedAt)}</span>
          {article.readingTime && (
            <>
              <span aria-hidden="true">·</span>
              <span>{formatReadingTime(article.readingTime)}</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
