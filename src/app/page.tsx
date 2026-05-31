import type { Metadata } from "next";
import HeroSection from "@/components/news/HeroSection";
import HomeContent from "@/components/news/HomeContent";
import MostRead from "@/components/news/MostRead";
import { getFeaturedArticle, getRecentArticles, newsArticles } from "@/data/news";

export const metadata: Metadata = {
  title: "Impacto News — Notícias que importam",
  description:
    "Acompanhe as principais notícias do Brasil e do mundo em tempo real. Política, economia, tecnologia, esportes e muito mais.",
};

export default function HomePage() {
  const featuredArticle = getFeaturedArticle();
  const mostReadArticles = getRecentArticles(5);

  return (
    <>
      {featuredArticle && <HeroSection article={featuredArticle} />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
          <div className="min-w-0">
            <HomeContent
              articles={newsArticles}
              featuredId={featuredArticle?.id}
            />
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-32 space-y-8">
              <MostRead articles={mostReadArticles} />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
