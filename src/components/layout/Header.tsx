"use client";

import { useState, useEffect } from "react";
import { clsx } from "clsx";
import Logo from "@/components/ui/Logo";
import NavLink from "@/components/layout/NavLink";


const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/politica", label: "Política" },
  { href: "/economia", label: "Economia" },
  { href: "/tecnologia", label: "Tecnologia" },
  { href: "/esportes", label: "Esportes" },
  { href: "/saude", label: "Saúde" },
  { href: "/mundo", label: "Mundo" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []); 

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 w-full bg-white border-b border-neutral-200",
        "transition-shadow duration-300",
        scrolled && "shadow-md"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          
          <Logo />

          
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={clsx(
              "md:hidden flex flex-col justify-center items-center",
              "w-10 h-10 rounded-md gap-1.5",
              "transition-colors duration-200",
              "hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            )}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={clsx(
                "block w-5 h-0.5 bg-neutral-800 rounded transition-transform duration-300",
                menuOpen && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={clsx(
                "block w-5 h-0.5 bg-neutral-800 rounded transition-opacity duration-300",
                menuOpen && "opacity-0"
              )}
            />
            <span
              className={clsx(
                "block w-5 h-0.5 bg-neutral-800 rounded transition-transform duration-300",
                menuOpen && "-translate-y-2 -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      
      <div
        id="mobile-menu"
        className={clsx(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <nav
          className="flex flex-col px-4 pb-4 pt-2 gap-1 border-t border-neutral-100"
          aria-label="Navegação mobile"
        >
          {NAV_LINKS.map((link) => (
            <div key={link.href} className="py-2 border-b border-neutral-100 last:border-0">
              <NavLink
                href={link.href}
                label={link.label}
                onClick={() => setMenuOpen(false)}
              />
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
