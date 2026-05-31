import Link from "next/link";
import Logo from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-4 py-20 text-center">
      {/* Número 404 decorativo */}
      <div className="relative mb-8" aria-hidden="true">
        <span className="font-heading font-black text-[8rem] sm:text-[12rem] leading-none text-neutral-100 select-none">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <Logo />
        </div>
      </div>

      <div className="max-w-md space-y-3 mb-8">
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-neutral-900">
          Página não encontrada
        </h1>
        <p className="text-neutral-500 text-base leading-relaxed">
          A página que você está procurando pode ter sido removida, renomeada
          ou está temporariamente indisponível.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          href="/"
          className="px-6 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors duration-200"
        >
          Voltar para a home
        </Link>
        <Link
          href="/politica"
          className="px-6 py-2.5 bg-neutral-100 text-neutral-700 text-sm font-semibold rounded-lg hover:bg-neutral-200 transition-colors duration-200"
        >
          Ver últimas notícias
        </Link>
      </div>
    </div>
  );
}
