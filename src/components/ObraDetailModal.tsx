import { useEffect } from 'react';
import { ObraCase, ServiceCategory } from '../data/decohonorData';
import { ResilientImage } from './ResilientImage';

interface ObraDetailModalProps {
  obra: ObraCase | null;
  onClose: () => void;
  onCotizarSimilar: (category: ServiceCategory) => void;
}

export function ObraDetailModal({ obra, onClose, onCotizarSimilar }: ObraDetailModalProps) {
  useEffect(() => {
    if (!obra) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [obra, onClose]);

  if (!obra) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="obra-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden my-auto">
        <div className="relative h-64 sm:h-72 w-full bg-light-surface-container">
          <ResilientImage
            src={obra.imageUrl}
            alt={obra.imageAlt}
            className="w-full h-full object-cover"
            fallbackLabel={obra.title}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle de obra"
            className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/95 text-light-primary border border-light-outline-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-2 text-label-sm font-label text-light-secondary uppercase">
              <span>{obra.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{obra.district}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{obra.duration}</span>
            </div>
            <h3 id="obra-detail-title" className="font-headline text-headline-md text-light-primary">
              {obra.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">{obra.description}</p>
          </div>

          <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-light-primary">
              Especificaciones técnicas aplicadas
            </span>
            <ul className="flex flex-col gap-1.5">
              {obra.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-2 font-body text-body-sm text-light-on-surface">
                  <span className="material-symbols-outlined text-body-md text-light-secondary shrink-0 mt-0.5" aria-hidden="true">
                    verified
                  </span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              Decohonor EIRL · RUC: 20543987949
            </span>
            <button
              type="button"
              onClick={() => {
                const cat = obra.category;
                onClose();
                onCotizarSimilar(cat);
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">Cotizar acabado similar</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
