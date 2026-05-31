# Impacto News

Plataforma moderna de notícias construida com  **Next.js, React, TypeScript e Tailwind CSS**focada em performance, acessibilidade e expperiência do usuário.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)

---

## Funcionalidades principais

- **Home** — Hero section com notícias em destaque e secção de mais lidas
- **Galeria de notícias** — Filtros por categoria, busca em tempo real e ordenação
- **Página de notícias** — Conteudo completo com metadados e artigos relacionados
- **Sistemas de categoria** — Filtro por categoria para fácil descoberta de conteúdo
- **Design Responsivo** — Mobilie-first, com breackpoints para tablet e desktop
- **SEO otimizado** — Sitemap dinâmico,robots.txt e meta tags estruturadas
- **Acessibilidade** — Conformidade WCAG com HTML Semântico e ARIA labels
- **Performance** — SSR, geração estática e otimização de imagens

---

## Como rodar
## Pré-requisitos

-Node.js 20.0 ou superior
-Npm ou  yarn

### instalação

```bash
# clone o repositório
git clone https://github.com/username/impacto-news.git
cd impacto-news 

# Instale as dependências
npm install
# ou
yarn install
```

### Desenvolvimento

``` Bash
# Inicie o servidor de desenvolvimento
npm run dev
# ou
yarn dev
```

acesse `http://localhost:3000` no navegador.

### Build para produção

```bash
# Crie o build otimizado
npm run build

# Inicie o servidor de produção
npm run start
```

### linting

``` bash
#verifique  a qualidae do código
npm  run lint
```

---

## Consumo de API

### Imagens via Unsplash

As imagens dos artigos são obtidas diretamente  do **Unsplash** através de URLs públicas, sem necessidade de autenticação ou chave de API.

```javascript
// Exemplo de URL Unsplash utilizada
imageUrl: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80"
```

**Vantagens**
- Sem dependência de chaves de API
- URLs diretas e confiáveis
- Imagens de alta qualidade
- Sem limites de requisições para uso editorial

**para alterar as imagens**, edite `src/data/news.tsx` e substitua as URLs do Unsplash pelas desejadas.

---

## Estrutura do Projeto

```
impacto-news/
├── src/
│   ├── app/                      # Diretório Next.js app
│   │   ├── globals.css           # Estilos globais
│   │   ├── layout.tsx            # Layout raiz
│   │   ├── page.tsx              # Página inicial
│   │   ├── loading.tsx           # Estado de carregamento
│   │   ├── not-found.tsx         # Página 404
│   │   ├── robots.ts             # Configuração para SEO
│   │   └── sitemap.ts            # Sitemap dinâmico
│   │
│   ├── components/               # Componentes React reutilizáveis
│   │   ├── layout/               # Componentes de layout
│   │   │   ├── Header.tsx        # Navegação principal
│   │   │   ├── Footer.tsx        # Rodapé
│   │   │   └── NavLink.tsx       # Links de navegação
│   │   │
│   │   ├── news/                 # Componentes específicos de notícias
│   │   │   ├── HeroSection.tsx   # Seção de notícias em destaque
│   │   │   ├── NewsCard.tsx      # Card individual de notícia
│   │   │   ├── NewsGrid.tsx      # Grid de artigos
│   │   │   ├── CategoryBar.tsx   # Filtro por categoria
│   │   │   ├── HomeContent.tsx   # Conteúdo da home
│   │   │   └── MostRead.tsx      # Artigos mais lidos
│   │   │
│   │   └── ui/                   # Componentes UI
│   │       ├── Logo.tsx          # Logo da marca
│   │       ├── CategoryBadge.tsx # Badges de categoria
│   │       ├── SectionTitle.tsx  # Títulos de seção
│   │       ├── Skeleton.tsx      # Skeleton loading
│   │       └── ScrollToTop.tsx   # Botão voltar ao topo
│   │
│   ├── data/                     # Dados estáticos
│   │   └── news.tsx              # Artigos de exemplo
│   │
│   ├── types/                    # Tipos TypeScript
│   │   └── news.ts               # Tipos de dados de notícia
│   │
│   └── lib/                      # Utilitários
│       └── formatters.ts         # Funções de formatação
│
├── public/                       # Ativos estáticos
├── package.json                  # Dependências do projeto
├── tsconfig.json                 # Configuração TypeScript
├── next.config.js                # Configuração Next.js
└── README.md                     # Este arquivo
```

---



## Stack
- **Next.js 16.2.6** - Framework React com roteamento SSR e otimização
- **React 19.2.4** - Biblioteca UI par componentes interativos
- **TypeScript** - JavaScript com tipagem estática
- **Tailwind CSS** - Utility-first CSS framework
- **HTML5 semântico** - Estrutura acessível
- **ES6+** - Classes, arrow function, template literals, promisies 

### Dependências  Principais

```json
{
  "next": "16.2.6",
  "react": "19.2.4",
  "react-dom": "19.2.4",
  "tailwindcss": "^4",
  "typescript": "^5",
  "clsx": "^2.1.1"
}
```

---

## Componentes Principais

### Navegação
- Barra de navegação responsiva
- Menu Hamburguer para mobilie
- Links de navegação com scroll suave

### Exibição de notícias
- **Hero Section** — Artigos em destaque com imagens grandes
- **News Grid** — Grid responsivo de artigos
- **News Cards** — Cards individuais com metadados
- **Category Bar** — Filtro por categoria

### Elementos UI
- Loading skeletons para melhor UX
- Badges de categoria
- Botão scroll to top
- Tipografia e espaçamento profissionais

---

## Otimizações

### Performance
- Server-Side Rendering (SSR)
- Static Generation
- Otimização de imagens
- Code splitting automático
- Cache headers otimizados

### SEO
- Sitemap dinâmico
- Meta tags estruturadas
- Robots.txt customizável
- Schema markup support
- Next.js Image otimizado

### Acessibilidade
- Estrutura HTML semântica
- ARIA labels e atributos
- Suporte a navegação por teclado
- Contraste de cores em conformidade
- Focus indicators em elementos interativos

---
Autor

Daniel Canaud

GitHub: https://github.com/DanielCanaud


