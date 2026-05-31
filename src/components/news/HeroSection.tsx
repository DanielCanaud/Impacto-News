import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/types/news";
import CategoryBadge from "@/components/ui/CategoryBadge";
import { formatRelativeDate, formatReadingTime } from "@/lib/formatters";

interface HeroSectionProps {
  article: NewsArticle;
}

export default function HeroSection({ article }: HeroSectionProps) {
  return (
    <section aria-label="Notícia em destaque" className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href={`/noticias/${article.slug}`}
          className="group block"
          aria-label={`Ler notícia: ${article.title}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-xl overflow-hidden shadow-lg">

            {/* Imagem — lado esquerdo no desktop, topo no mobile */}
            <div className="relative w-full aspect-video lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={article.imageUrl}
                alt={article.imageAlt}
                fill
                priority          // LCP: carrega com prioridade máxima
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay gradiente sutil na imagem */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Conteúdo — lado direito no desktop, abaixo no mobile */}
            <div className="flex flex-col justify-between p-6 sm:p-8 bg-white">

              {/* Topo: badge + metadados */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <CategoryBadge category={article.category} />
                  <span className="text-xs text-neutral-500 font-medium uppercase tracking-wide">
                    Destaque
                  </span>
                </div>

                {/* Título */}
                <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-neutral-900 leading-tight group-hover:text-brand-primary transition-colors duration-200">
                  {article.title}
                </h1>

                {/* Resumo */}
                <p className="text-neutral-600 text-base sm:text-lg leading-relaxed line-clamp-3">
                  {article.summary}
                </p>
              </div>

              {/* Rodapé: autor + data + tempo de leitura */}
              <div className="mt-6 pt-6 border-t border-neutral-100 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  {/* Avatar placeholder com inicial do autor */}
                  <div
                    className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <span className="text-brand-primary text-xs font-bold">
                      {article.author.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-800">
                      {article.author.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {formatRelativeDate(article.publishedAt)}
                    </p>
                  </div>
                </div>

                {article.readingTime && (
                  <span className="text-xs text-neutral-400 font-medium">
                    {formatReadingTime(article.readingTime)}
                  </span>
                )}
              </div>

              {/* CTA */}
              <div className="mt-6">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary group-hover:gap-3 transition-all duration-200">
                  Ler matéria completa
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
