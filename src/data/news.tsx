import { NewsArticle } from "@/types/news";

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Reforma tributária entra em fase final de regulamentação no Congresso",
    summary:
      "Parlamentares debatem os últimos pontos do texto que vai reformular o sistema de impostos no Brasil, com votação prevista para a próxima semana.",
    category: "Política",
    author: { name: "Ana Beatriz Costa" },
    publishedAt: "2026-05-26T08:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
    imageAlt: "Plenário do Congresso Nacional",
    slug: "reforma-tributaria-fase-final",
    featured: true,
    readingTime: 5,
  },
  {
    id: "2",
    title: "Banco Central mantém Selic em 10,5% ao ano na reunião do Copom",
    summary:
      "Decisão unânime surpreende analistas que esperavam corte de 0,25 ponto percentual diante da desaceleração da inflação.",
    category: "Economia",
    author: { name: "Rafael Mendes" },
    publishedAt: "2026-05-25T14:30:00Z",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    imageAlt: "Gráfico de mercado financeiro",
    slug: "banco-central-selic-copom",
    featured: false,
    readingTime: 4,
  },
  {
    id: "3",
    title: "Apple anuncia novo chip M4 Ultra com desempenho 40% superior ao predecessor",
    summary:
      "A empresa californiana revelou o processador durante evento especial, prometendo revolucionar o mercado de computadores profissionais.",
    category: "Tecnologia",
    author: { name: "Lucas Ferreira" },
    publishedAt: "2026-05-25T10:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    imageAlt: "Notebook Apple MacBook",
    slug: "apple-chip-m4-ultra",
    featured: false,
    readingTime: 3,
  },
  {
    id: "4",
    title: "Seleção brasileira convoca 26 jogadores para eliminatórias da Copa",
    summary:
      "Técnico Dorival Júnior surpreende com retorno de veteranos e inclusão de três estreantes na lista divulgada nesta segunda-feira.",
    category: "Esportes",
    author: { name: "Carla Souza" },
    publishedAt: "2026-05-24T18:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    imageAlt: "Jogadores de futebol em campo",
    slug: "selecao-brasileira-convocacao",
    featured: false,
    readingTime: 3,
  },
  {
    id: "5",
    title: "OMS alerta para aumento de casos de dengue na América Latina",
    summary:
      "Organização pede reforço nas campanhas de prevenção após registros recordes em países como Brasil, Colômbia e Argentina.",
    category: "Saúde",
    author: { name: "Mariana Lima" },
    publishedAt: "2026-05-24T09:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
    imageAlt: "Profissional de saúde com equipamentos",
    slug: "oms-alerta-dengue-america-latina",
    featured: false,
    readingTime: 4,
  },
  {
    id: "6",
    title: "União Europeia aprova regulamentação histórica para inteligência artificial",
    summary:
      "O AI Act entra em vigor com regras rígidas para sistemas de alto risco, multas de até 35 milhões de euros e proibição de vigilância em massa.",
    category: "Tecnologia",
    author: { name: "Pedro Alves" },
    publishedAt: "2026-05-23T16:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    imageAlt: "Representação visual de inteligência artificial",
    slug: "ue-regulamentacao-inteligencia-artificial",
    featured: false,
    readingTime: 6,
  },
];

export const getFeaturedArticle = (): NewsArticle | undefined =>
  newsArticles.find((article) => article.featured);

export const getArticlesByCategory = (category: string): NewsArticle[] =>
  newsArticles.filter((article) => article.category === category);

export const getRecentArticles = (limit = 5): NewsArticle[] =>
  [...newsArticles]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
