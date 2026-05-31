"use client";

import { useState, useMemo } from "react";
import type { NewsArticle } from "@/types/news";
import type { CategoryFilter } from "@/components/news/CategoryBar";
import CategoryBar from "@/components/news/CategoryBar";
import NewsGrid from "@/components/news/NewsGrid";

interface HomeContentProps {
  articles: NewsArticle[];
  featuredId?: string;
}

export default function HomeContent({
  articles,
  featuredId,
}: HomeContentProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Todas");

  const counts = useMemo(() => {
    const result: Partial<Record<CategoryFilter, number>> = {
      Todas: articles.length,
    };

    articles.forEach((article) => {
      result[article.category] = (result[article.category] ?? 0) + 1;
    });

    return result;
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const withoutFeatured = articles.filter(
      (article) => article.id !== featuredId
    );

    if (activeCategory === "Todas") return withoutFeatured;

    return withoutFeatured.filter(
      (article) => article.category === activeCategory
    );
  }, [articles, activeCategory, featuredId]);

  const sectionTitle =
    activeCategory === "Todas" ? "Últimas notícias" : activeCategory;

  const sectionSubtitle =
    activeCategory === "Todas"
      ? "Acompanhe as principais histórias do momento"
      : `${filteredArticles.length} ${filteredArticles.length === 1 ? "notícia encontrada" : "notícias encontradas"}`;

  return (
    <>
      <CategoryBar
        active={activeCategory}
        onChange={setActiveCategory}
        counts={counts}
      />

      {filteredArticles.length > 0 ? (
        <NewsGrid
          articles={filteredArticles}
          title={sectionTitle}
          subtitle={sectionSubtitle}
        />
      ) : (
        <EmptyState category={activeCategory} />
      )}
    </>
  );
}


function EmptyState({ category }: { category: CategoryFilter }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col items-center justify-center text-center gap-4">
        <div
          className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-neutral-400"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <div>
          <p className="font-heading font-bold text-lg text-neutral-800">
            Nenhuma notícia em {category}
          </p>
          <p className="text-sm text-neutral-500 mt-1">
            Tente outra categoria ou volte mais tarde.
          </p>
        </div>
      </div>
    </section>
  );
}
