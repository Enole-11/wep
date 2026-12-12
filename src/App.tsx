import { useEffect, useState } from 'react';
import {
  CommunityPost,
  FAQ_ITEMS,
  GUIDE_FACTORS,
  HERO_IMAGE,
  INITIAL_COMMUNITY_POSTS,
  OBRA_CASES,
  ObraCategory,
  ObraCase,
  SavedQuote,
  SERVICE_LINES,
  ServiceCategory,
} from './data/decohonorData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { CotizadorModal } from './components/CotizadorModal';
import { ObraDetailModal } from './components/ObraDetailModal';
import { ComunidadModal } from './components/ComunidadModal';

const QUOTES_STORAGE_KEY = 'decohonor_saved_quotes_v1';
const COMMUNITY_STORAGE_KEY = 'decohonor_community_posts_v1';
const VIGENCIA_TARIFAS_ISO = '2026-12-12';
const VIGENCIA_TARIFAS_DISPLAY = '12/12/2026';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function trackInboundEvent(ctaLocation: string, ctaText: string, campaign: string) {
  const payload = {
    event: 'inbound_cta_click',
    entity_name: 'Decohonor EIRL',
    entity_ruc: '20543987949',
    cta_location: ctaLocation,
    cta_text: ctaText,
    utm_source: 'web',
    utm_medium: 'inbound',
    utm_campaign: campaign,
    timestamp: new Date().toISOString(),
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
  console.log('[GA4 Event] inbound_cta_click', payload);
}

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState<'todos' | ObraCategory>('todos');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Interactive modals state
  const [cotizadorOpen, setCotizadorOpen] = useState(false);
  const [cotizadorCategory, setCotizadorCategory] = useState<ServiceCategory>('pintura');
  const [selectedObra, setSelectedObra] = useState<ObraCase | null>(null);
  const [comunidadOpen, setComunidadOpen] = useState(false);
  const [comunidadMode, setComunidadMode] = useState<'espacios' | 'galeria'>('espacios');

  // Detect inbound UTM parameters when arriving from web.html
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const servicioParam = params.get('servicio');
    const validCategories: ServiceCategory[] = ['pintura', 'melamina', 'aluminio', 'combinado'];

    if (utmSource === 'web') {
      const targetCategory: ServiceCategory = validCategories.includes(
        servicioParam as ServiceCategory
      )
        ? (servicioParam as ServiceCategory)
        : 'pintura';
      setCotizadorCategory(targetCategory);
      setCotizadorOpen(true);
    }
  }, []);

  // Persistent state in localStorage
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>(() => {
    try {
      const raw = localStorage.getItem(QUOTES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedQuote[]) : [];
    } catch {
      return [];
    }
  });

  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() => {
    try {
      const raw = localStorage.getItem(COMMUNITY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CommunityPost[]) : INITIAL_COMMUNITY_POSTS;
    } catch {
      return INITIAL_COMMUNITY_POSTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(savedQuotes));
    } catch {
      // ignore storage write failure
    }
  }, [savedQuotes]);

  useEffect(() => {
    try {
      localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(communityPosts));
    } catch {
      // ignore storage write failure
    }
  }, [communityPosts]);

  const handleOpenCotizador = (
    category: ServiceCategory = 'pintura',
    tracking?: { location: string; text: string; campaign: string }
  ) => {
    if (tracking) {
      trackInboundEvent(tracking.location, tracking.text, tracking.campaign);
    }
    setCotizadorCategory(category);
    setCotizadorOpen(true);
  };

  const handleOpenComunidad = (mode: 'espacios' | 'galeria') => {
    setComunidadMode(mode);
    setComunidadOpen(true);
  };

  const handleSaveQuote = (quote: SavedQuote) => {
    setSavedQuotes((prev) => [quote, ...prev]);
  };

  const handleAddCommunityPost = (post: CommunityPost) => {
    setCommunityPosts((prev) => [post, ...prev]);
  };

  const visibleCases =
    selectedFilter === 'todos'
      ? OBRA_CASES
      : OBRA_CASES.filter((c) => c.category === selectedFilter);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {/* Encabezado Institucional */}
      <Header onOpenCotizador={handleOpenCotizador} />

      <main className="flex-1">
        {/* 1. Hero Institucional */}
        <section id="inicio" className="bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-amber-soft text-light-secondary border border-light-outline-variant">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-sm">
                  Decohonor EIRL | RUC: 20543987949
                </span>
              </span>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                Acabados de construcciones, melamina y aluminio | Decohonor EIRL
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Soluciones de pintura, mobiliario en melamina y carpintería de aluminio con respaldo
                formal y enfoque en la experiencia y el resultado del cliente.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => handleOpenCotizador('pintura')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="font-label text-label-lg">Ir al cotizador</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg">Ver líneas de servicio</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                <ResilientImage
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                  fallbackIcon="home_work"
                  fallbackLabel="Acabados integrales Decohonor EIRL"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Autoridad y Líneas de Servicio */}
        <section
          id="servicios"
          className="bg-light-surface-container-low border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-page-margin py-12 lg:py-section flex flex-col gap-gutter-xl">
            {/* Bloque de autoridad */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  workspace_premium
                </span>
                <p className="font-body text-body-lg text-light-on-surface text-pretty">
                  Empresa formal constituida:{' '}
                  <strong className="font-bold text-light-primary">
                    Decohonor EIRL (RUC: 20543987949)
                  </strong>
                  . Especialistas en acabados de construcción, pintura, melamina y carpintería de
                  aluminio.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-light-primary text-balance">
                Nuestras líneas de servicio
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Cada especialidad se ejecuta con planificación previa, materiales acordes al
                ambiente y entrega ordenada.
              </p>
            </div>

            {/* 3 tarjetas limpias de servicios */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {SERVICE_LINES.map((service) => (
                <article
                  key={service.id}
                  className="h-full flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg gap-gutter-lg"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <header className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-headline-md text-light-primary"
                        aria-hidden="true"
                      >
                        {service.icon}
                      </span>
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {service.title}
                      </h3>
                    </header>
                    <div>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <footer className="pt-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => handleOpenCotizador(service.id)}
                      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
                    >
                      <span className="font-label text-label-lg">Ir al cotizador</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Inbound Marketing y Contenido de Valor */}
        <section
          id="contenido-inbound"
          className="bg-light-surface border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-page-margin py-12 lg:py-section flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Pieza 1 — Guía práctica */}
              <article className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Guía práctica
                  </span>
                  <h2 className="font-headline text-headline-md text-light-primary text-balance">
                    Guía para elegir pintura, melamina y aluminio según el ambiente de tu obra
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Para elegir correctamente pintura, melamina y aluminio debes evaluar tres variables del ambiente: humedad, nivel de tránsito y ventilación. Seleccionar el material adecuado desde el inicio evita reparaciones prematuras.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-gutter-sm">
                  {GUIDE_FACTORS.map((factor) => (
                    <div
                      key={factor.id}
                      className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-sm"
                    >
                      <span
                        className="material-symbols-outlined text-title-lg text-light-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        {factor.icon}
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {factor.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {factor.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenCotizador('combinado', {
                        location: 'inbound_guia',
                        text: '¿Ya definiste el ambiente? Cotiza aquí tu proyecto',
                        campaign: 'guia_ambientes',
                      })
                    }
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-light-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span className="font-label text-label-lg">
                      ¿Ya definiste el ambiente? Cotiza aquí tu proyecto
                    </span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>

              {/* Pieza 2 — Preguntas frecuentes */}
              <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Preguntas frecuentes
                  </span>
                  <h2 className="font-headline text-headline-md text-light-primary text-balance">
                    Preguntas frecuentes sobre pintura, melamina y aluminio antes de cotizar
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Para agilizar tu presupuesto en pintura, melamina o aluminio basta contar con medidas referenciales, fotos del ambiente y el distrito de la obra.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {FAQ_ITEMS.map((faq) => (
                    <details
                      key={faq.id}
                      open={faq.defaultOpen}
                      className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md"
                    >
                      <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                        <span className="font-title text-title-md text-light-on-surface">
                          {faq.question}
                        </span>
                        <span
                          className="material-symbols-outlined text-title-lg text-light-primary transition-transform duration-state-change group-open:rotate-180 shrink-0"
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </summary>
                      <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant">
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenCotizador('pintura', {
                        location: 'inbound_faq',
                        text: '¿Resolviste tus dudas? Solicita tu cotización en el Landing Page',
                        campaign: 'faq_acabados',
                      })
                    }
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span className="font-label text-label-lg">
                      ¿Resolviste tus dudas? Solicita tu cotización en el Landing Page
                    </span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Prueba Social y Comunidad Digital */}
        <section
          id="obras"
          className="bg-light-surface-container-low border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-page-margin py-12 lg:py-section flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <h2 className="font-headline text-headline-lg text-light-primary text-balance">
                  Acabados en obra
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Conoce nuestros acabados en obra: trabajos realizados en pintura, mobiliario en
                  melamina y carpintería de aluminio para hogares y locales.
                </p>
              </div>

              {/* Filtros simples */}
              <div
                role="group"
                aria-label="Filtrar trabajos por especialidad"
                className="flex flex-wrap items-center gap-gutter-sm"
              >
                {(
                  [
                    { id: 'todos', label: 'Todos' },
                    { id: 'pintura', label: 'Pintura' },
                    { id: 'melamina', label: 'Melamina' },
                    { id: 'aluminio', label: 'Aluminio' },
                  ] as const
                ).map((tab) => {
                  const active = selectedFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFilter(tab.id)}
                      className={`inline-flex items-center px-gutter-md py-2 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                      }`}
                    >
                      <span className="font-label text-label-lg">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tarjetas limpias de casos */}
            <div id="casos-grid" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {visibleCases.map((caso) => (
                <article
                  key={caso.id}
                  onClick={() => setSelectedObra(caso)}
                  className="h-full flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden hover:border-light-primary transition-colors duration-state-change cursor-pointer group"
                >
                  <div className="h-48 w-full bg-light-surface-container overflow-hidden">
                    <ResilientImage
                      src={caso.imageUrl}
                      alt={caso.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                      fallbackLabel={caso.title}
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                    <div className="flex flex-col gap-gutter-sm">
                      <header className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm uppercase text-light-secondary">
                          {caso.categoryLabel}
                        </span>
                        <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                          {caso.title}
                        </h3>
                      </header>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {caso.description}
                      </p>
                    </div>
                    <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-primary">
                      <span className="font-label text-label-sm">{caso.district}</span>
                      <span className="inline-flex items-center gap-1 font-label text-label-sm">
                        Ver ficha técnica
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Comunidad Digital */}
            <div
              id="comunidad"
              className="pt-gutter-lg border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-2 gap-gutter-lg"
            >
              {/* Bloque 1: Espacios Listos — Decohonor */}
              <button
                type="button"
                onClick={() => handleOpenComunidad('espacios')}
                className="text-left flex flex-col justify-between gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <header className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-headline-md text-light-secondary"
                      aria-hidden="true"
                    >
                      forum
                    </span>
                    <h3 className="font-title text-title-lg text-light-primary">
                      Espacios Listos — Decohonor
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Comunidad abierta para compartir consejos prácticos de cuidado de pintura,
                    melamina y aluminio, además de resolver dudas puntuales de remodelación antes de
                    iniciar tu obra.
                  </p>
                </div>
                <div className="inline-flex items-center gap-gutter-xs text-light-primary">
                  <span className="font-label text-label-lg">Sumarme a Espacios Listos</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
              </button>

              {/* Bloque 2: Galería Colaborativa de Proyectos */}
              <button
                type="button"
                onClick={() => handleOpenComunidad('galeria')}
                className="text-left flex flex-col justify-between gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <header className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-headline-md text-light-secondary"
                      aria-hidden="true"
                    >
                      photo_library
                    </span>
                    <h3 className="font-title text-title-lg text-light-primary">
                      Galería Colaborativa de Proyectos
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Invitamos a nuestros clientes, maestros de obra y arquitectos aliados a compartir
                    fotografías de sus ambientes terminados y consultar opciones de acabados
                    compatibles.
                  </p>
                </div>
                <div className="inline-flex items-center gap-gutter-xs text-light-primary">
                  <span className="font-label text-label-lg">Compartir proyecto o consultar</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Transparencia, Vigencia y Pie de Página */}
      <footer id="cotizador" className="bg-light-primary text-light-on-primary">
        <div className="max-w-6xl mx-auto px-page-margin py-12 flex flex-col gap-gutter-xl">
          {/* Aviso de vigencia real y acceso directo a cotización */}
          <div className="bg-light-primary-container rounded-md p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg border border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <div className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary-container"
                  aria-hidden="true"
                >
                  event_available
                </span>
                <span className="font-mono text-mono-sm text-light-on-primary-container tabular-nums">
                  Vigencia de tarifas referenciales:{' '}
                  <time dateTime={VIGENCIA_TARIFAS_ISO}>{VIGENCIA_TARIFAS_DISPLAY}</time>
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-primary">
                ¿Listo para evaluar tu obra con Decohonor EIRL?
              </h2>
              <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                Las tarifas referenciales vigentes al{' '}
                <time dateTime={VIGENCIA_TARIFAS_ISO}>{VIGENCIA_TARIFAS_DISPLAY}</time> se confirman
                tras la revisión de medidas, estado de superficie y especificaciones técnicas en
                nuestro cotizador.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => handleOpenCotizador('pintura')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-amber-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">Ir al cotizador</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          {/* Datos formales y Política de Privacidad */}
          <div className="pt-gutter-lg border-t border-light-primary-container flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-title-md text-light-on-primary">
                Decohonor EIRL
              </span>
              <span className="font-mono text-mono-sm text-light-on-primary-container tabular-nums">
                RUC: 20543987949 · Acabados de construcción, pintura, melamina y carpintería de
                aluminio
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-lg">
              <button
                id="privacy-toggle"
                type="button"
                aria-expanded={privacyOpen}
                aria-controls="privacy-panel"
                onClick={() => setPrivacyOpen((prev) => !prev)}
                className="font-label text-label-lg text-light-on-primary-container underline underline-offset-4 hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
              >
                Política de privacidad
              </button>
              <a
                href="web.html"
                className="font-label text-label-lg text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change"
              >
                Web institucional (HTML5)
              </a>
              <a
                href="#servicios"
                className="font-label text-label-lg text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change"
              >
                Líneas de servicio
              </a>
              <a
                href="#contenido-inbound"
                className="font-label text-label-lg text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change"
              >
                Preguntas frecuentes
              </a>
            </div>
          </div>

          {/* Panel desplegable de Política de Privacidad */}
          {privacyOpen && (
            <div
              id="privacy-panel"
              className="bg-light-primary-container rounded-md p-gutter-md text-light-on-primary-container"
            >
              <p className="font-body text-body-sm text-pretty">
                <strong className="font-bold text-light-on-primary">
                  Política de privacidad — Decohonor EIRL (RUC: 20543987949):
                </strong>{' '}
                Los datos proporcionados al solicitar una cotización o participar en la comunidad se
                utilizan exclusivamente para elaborar presupuestos, coordinar visitas técnicas y
                responder consultas sobre acabados. No compartimos información con terceros ajenos a
                la ejecución del servicio.
              </p>
            </div>
          )}
        </div>
      </footer>

      {/* Modales interactivos */}
      <CotizadorModal
        isOpen={cotizadorOpen}
        initialCategory={cotizadorCategory}
        onClose={() => setCotizadorOpen(false)}
        savedQuotes={savedQuotes}
        onSaveQuote={handleSaveQuote}
      />

      <ObraDetailModal
        obra={selectedObra}
        onClose={() => setSelectedObra(null)}
        onCotizarSimilar={handleOpenCotizador}
      />

      <ComunidadModal
        isOpen={comunidadOpen}
        initialMode={comunidadMode}
        posts={communityPosts}
        onAddPost={handleAddCommunityPost}
        onClose={() => setComunidadOpen(false)}
      />
    </div>
  );
}
