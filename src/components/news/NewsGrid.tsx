import type { NewsArticle } from "@/types/news";
import NewsCard from "@/components/news/NewsCard";
import SectionTitle from "@/components/ui/SectionTitle";

interface NewsGridProps {
  articles: NewsArticle[];
  title?: string;
  subtitle?: string;
}

export default function NewsGrid({
  articles,
  title = "Últimas notícias",
  subtitle,
}: NewsGridProps) {
  if (articles.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-neutral-500 text-sm">
          Nenhuma notícia encontrada.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label={title}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <SectionTitle
        title={title}
        subtitle={subtitle}
        className="mb-6"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <NewsCard
            key={article.id}
            article={article}
            variant="vertical"
            imagePriority={index < 3}
          />
        ))}
      </div>
    </section>
  );
}
