import Link from "next/link";
import Logo from "@/components/ui/Logo";

const FOOTER_LINKS = {
  editorias: [
    { href: "/politica", label: "Política" },
    { href: "/economia", label: "Economia" },
    { href: "/tecnologia", label: "Tecnologia" },
    { href: "/esportes", label: "Esportes" },
    { href: "/saude", label: "Saúde" },
    { href: "/mundo", label: "Mundo" },
    { href: "/cultura", label: "Cultura" },
  ],
  institucional: [
    { href: "/sobre", label: "Sobre nós" },
    { href: "/equipe", label: "Nossa equipe" },
    { href: "/anuncie", label: "Anuncie aqui" },
    { href: "/contato", label: "Contato" },
  ],
  legal: [
    { href: "/privacidade", label: "Política de privacidade" },
    { href: "/termos", label: "Termos de uso" },
    { href: "/cookies", label: "Política de cookies" },
  ],
};

const SOCIAL_LINKS = [
  {
    href: "https://instagram.com",
    label: "Instagram",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    href: "https://twitter.com",
    label: "Twitter / X",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: "https://youtube.com",
    label: "YouTube",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="bg-neutral-900 text-neutral-400 mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div className="lg:col-span-1 flex flex-col gap-4">
            <div className="[&_span:last-child]:text-white [&_span:first-child]:bg-brand-primary">
              <Logo />
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              Jornalismo independente com cobertura completa dos fatos que
              moldam o Brasil e o mundo.
            </p>

            <div className="flex items-center gap-3 mt-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-brand-primary hover:text-white transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-4">
              Editorias
            </h3>
            <nav aria-label="Links de editorias">
              <ul className="flex flex-col gap-2">
                {FOOTER_LINKS.editorias.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-4">
              Institucional
            </h3>
            <nav aria-label="Links institucionais">
              <ul className="flex flex-col gap-2">
                {FOOTER_LINKS.institucional.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-4">
                Contato
              </h3>
              <address className="not-italic flex flex-col gap-2">
                <a
                  href="mailto:redacao@impactonews.com.br"
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  redacao@impactonews.com.br
                </a>
                <a
                  href="tel:+551140028922"
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  (11) 4002-8922
                </a>
              </address>
            </div>

            <div>
              <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-3">
                Newsletter
              </h3>
              <p className="text-xs text-neutral-500 mb-3">
                Receba as principais notícias no seu e-mail.
              </p>
              
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="seu@email.com"
                  disabled
                  aria-label="E-mail para newsletter"
                  className="flex-1 min-w-0 px-3 py-2 text-sm bg-neutral-800 border border-neutral-700 rounded-lg text-neutral-300 placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-brand-primary disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  disabled
                  className="px-3 py-2 bg-brand-primary text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-600 text-center sm:text-left">
            © {currentYear} Impacto News. Todos os direitos reservados.
          </p>
          <nav aria-label="Links legais">
            <ul className="flex items-center gap-4">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
