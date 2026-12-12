import { useState } from 'react';
import { ServiceCategory } from '../data/decohonorData';

interface HeaderProps {
  onOpenCotizador: (category?: ServiceCategory) => void;
}

export function Header({ onOpenCotizador }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleCotizadorClick = () => {
    setMobileMenuOpen(false);
    onOpenCotizador('pintura');
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#inicio"
          className="flex flex-col gap-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm shrink-0"
        >
          <span className="font-headline text-title-lg text-light-primary whitespace-nowrap">
            Decohonor EIRL
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
            RUC: 20543987949
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-gutter-lg">
          <a
            href="#servicios"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Servicios
          </a>
          <a
            href="#contenido-inbound"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Guía y preguntas
          </a>
          <a
            href="#obras"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Obras
          </a>
          <a
            href="#comunidad"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Comunidad
          </a>
          <a
            href="web.html"
            className="font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Web HTML5
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => onOpenCotizador('pintura')}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Ir al cotizador</span>
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-page-margin py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            <a
              href="#servicios"
              onClick={handleNavClick}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary"
            >
              Servicios
            </a>
            <a
              href="#contenido-inbound"
              onClick={handleNavClick}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary"
            >
              Guía y preguntas
            </a>
            <a
              href="#obras"
              onClick={handleNavClick}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary"
            >
              Obras
            </a>
            <a
              href="#comunidad"
              onClick={handleNavClick}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary"
            >
              Comunidad
            </a>
            <a
              href="web.html"
              onClick={handleNavClick}
              className="py-2 font-label text-label-lg text-light-secondary hover:text-light-primary"
            >
              Web HTML5
            </a>
            <button
              type="button"
              onClick={handleCotizadorClick}
              className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer"
            >
              <span className="font-label text-label-lg">Ir al cotizador</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
