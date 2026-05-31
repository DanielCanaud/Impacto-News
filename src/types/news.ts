export type Category =
  | "Política"
  | "Economia"
  | "Tecnologia"
  | "Esportes"
  | "Saúde"
  | "Mundo"
  | "Cultura";

export interface Author {
  name: string;
  avatar?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content?: string;
  category: Category;
  author: Author;
  publishedAt: string;   
  imageUrl: string;
  imageAlt: string;
  slug: string;
  featured?: boolean;    
  readingTime?: number;  
}
