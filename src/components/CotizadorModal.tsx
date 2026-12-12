import { useEffect, useMemo, useState, FormEvent } from 'react';
import {
  calculateEstimate,
  EnvironmentType,
  FinishTier,
  LIMA_DISTRICTS,
  SavedQuote,
  SERVICE_LINES,
  ServiceCategory,
} from '../data/decohonorData';

interface CotizadorModalProps {
  isOpen: boolean;
  initialCategory: ServiceCategory;
  onClose: () => void;
  savedQuotes: SavedQuote[];
  onSaveQuote: (quote: SavedQuote) => void;
}

const SPECIALTY_OPTIONS: { id: ServiceCategory; label: string; icon: string }[] = [
  { id: 'pintura', label: 'Pintura', icon: 'format_paint' },
  { id: 'melamina', label: 'Melamina', icon: 'dresser' },
  { id: 'aluminio', label: 'Aluminio', icon: 'window' },
  { id: 'combinado', label: 'Paquete combinado', icon: 'layers' },
];

const ENV_OPTIONS: { id: EnvironmentType; label: string; hint: string }[] = [
  { id: 'hogar', label: 'Hogar / Departamento', hint: 'Dormitorios, sala, comedor o closet' },
  { id: 'humedad', label: 'Cocina / Baño / Lavandería', hint: 'Requiere RH, antihongos y sellado neutro' },
  { id: 'comercial', label: 'Local comercial / Oficina', hint: 'Alto tránsito, tapacanto grueso y riel reforzado' },
];

const TIER_OPTIONS: { id: FinishTier; label: string }[] = [
  { id: 'estandar', label: 'Estándar' },
  { id: 'tecnico', label: 'Técnico (Lavable / RH / Templado)' },
  { id: 'premium', label: 'Premium arquitectónico' },
];

export function CotizadorModal({
  isOpen,
  initialCategory,
  onClose,
  savedQuotes,
  onSaveQuote,
}: CotizadorModalProps) {
  const [activeTab, setActiveTab] = useState<'calcular' | 'historial'>('calcular');
  const [specialty, setSpecialty] = useState<ServiceCategory>(initialCategory);
  const [environment, setEnvironment] = useState<EnvironmentType>('hogar');
  const [tier, setTier] = useState<FinishTier>('tecnico');
  const [quantity, setQuantity] = useState<number>(80);
  const [district, setDistrict] = useState<string>(LIMA_DISTRICTS[0]);

  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedQuote, setSubmittedQuote] = useState<SavedQuote | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSpecialty(initialCategory);
      const line = SERVICE_LINES.find((s) => s.id === initialCategory);
      setQuantity(line ? line.defaultUnit : 40);
      setSubmittedQuote(null);
      setErrors({});
    }
  }, [isOpen, initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const currentLine = useMemo(
    () => SERVICE_LINES.find((s) => s.id === specialty),
    [specialty]
  );

  const unitConfig = useMemo(() => {
    if (currentLine) {
      return {
        label: currentLine.unitLabel,
        min: currentLine.minUnit,
        max: currentLine.maxUnit,
      };
    }
    return {
      label: 'Área total referencial del proyecto (m²)',
      min: 10,
      max: 400,
    };
  }, [currentLine]);

  const estimate = useMemo(
    () => calculateEstimate(specialty, environment, tier, quantity),
    [specialty, environment, tier, quantity]
  );

  const materialRecommendation = useMemo(() => {
    if (environment === 'humedad') {
      return 'Sugerencia técnica: Pintura lavable antihongos, tableros RH resistentes a humedad y sellado neutro en carpintería de aluminio.';
    }
    if (environment === 'comercial') {
      return 'Sugerencia técnica: Pintura satinada de alta lavabilidad, tapacantos gruesos PVC (2 mm) y rieles reforzados para alto tránsito.';
    }
    return 'Sugerencia técnica: Preparación con empastado fino, protección de pisos/muebles existentes y herrajes de cierre suave.';
  }, [environment]);

  if (!isOpen) return null;

  const handleSpecialtyChange = (next: ServiceCategory) => {
    setSpecialty(next);
    const line = SERVICE_LINES.find((s) => s.id === next);
    setQuantity(line ? line.defaultUnit : 45);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (clientName.trim().length < 2) {
      nextErrors.clientName = 'Ingresa tu nombre o razón social.';
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^\+?\d{7,12}$/.test(cleanPhone)) {
      nextErrors.phone = 'Ingresa un número de teléfono o WhatsApp válido (7 a 12 dígitos).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const code = `DH-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const quote: SavedQuote = {
      id: `${Date.now()}`,
      code,
      specialty,
      environment,
      tier,
      quantity,
      district,
      estimateMin: estimate.min,
      estimateMax: estimate.max,
      clientName: clientName.trim(),
      phone: cleanPhone,
      email: email.trim(),
      notes: notes.trim(),
      createdAt: '12/12/2026',
    };

    onSaveQuote(quote);
    setSubmittedQuote(quote);
    setErrors({});
  };

  const formatSoles = (val: number) =>
    `S/ ${val.toLocaleString('es-PE', { minimumFractionDigits: 0 })}`;

  const getSpecialtyName = (cat: ServiceCategory) =>
    SPECIALTY_OPTIONS.find((s) => s.id === cat)?.label || cat;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cotizador-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <h2 id="cotizador-modal-title" className="font-headline text-title-lg text-light-on-primary">
              Cotizador referencial de acabados
            </h2>
            <p className="font-mono text-mono-sm text-light-on-primary-container tabular-nums">
              Decohonor EIRL · RUC: 20543987949 · Vigencia: 12/12/2026
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar cotizador"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-primary-container bg-light-primary-container text-light-on-primary hover:bg-light-secondary transition-colors duration-state-change cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Sub-nav tabs */}
        <div className="border-b border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md flex-wrap">
          <div className="flex items-center gap-gutter-sm" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'calcular'}
              onClick={() => setActiveTab('calcular')}
              className={`px-gutter-md py-1.5 rounded font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'calcular'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
              }`}
            >
              Calcular y solicitar visita
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'historial'}
              onClick={() => setActiveTab('historial')}
              className={`px-gutter-md py-1.5 rounded font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                activeTab === 'historial'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
              }`}
            >
              Solicitudes guardadas ({savedQuotes.length})
            </button>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Montos referenciales sujetos a verificación de medidas en obra
          </span>
        </div>

        {/* Body */}
        <div className="p-gutter-lg overflow-y-auto flex-1">
          {activeTab === 'historial' ? (
            <div className="flex flex-col gap-gutter-md">
              {savedQuotes.length === 0 ? (
                <div className="p-gutter-xl rounded-md bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-4xl text-light-primary" aria-hidden="true">
                    assignment
                  </span>
                  <h3 className="font-title text-title-lg text-light-primary">
                    Aún no registras solicitudes de cotización
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                    Configura tu proyecto en el calculador para obtener un estimado referencial y guardar tu solicitud técnica.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('calcular')}
                    className="mt-2 px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg cursor-pointer"
                  >
                    Ir al calculador
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-gutter-md">
                  {savedQuotes.map((q) => (
                    <article
                      key={q.id}
                      className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-gutter-sm flex-wrap">
                          <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                            {q.code}
                          </span>
                          <span aria-hidden="true" className="text-light-outline">·</span>
                          <span className="font-title text-title-md text-light-primary">
                            {getSpecialtyName(q.specialty)}
                          </span>
                          <span aria-hidden="true" className="text-light-outline">·</span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {q.district}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface">
                          Cliente: {q.clientName} ({q.phone}) — Medida referencial: {q.quantity}{' '}
                          {q.specialty === 'melamina' ? 'ml' : 'm²'}
                        </p>
                        {q.notes && (
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            Notas: {q.notes}
                          </p>
                        )}
                      </div>
                      <div className="shrink-0 text-left md:text-right">
                        <span className="block font-label text-label-sm uppercase text-light-secondary">
                          Estimado referencial
                        </span>
                        <span className="font-headline text-title-lg text-light-primary tabular-nums">
                          {formatSoles(q.estimateMin)} – {formatSoles(q.estimateMax)}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ) : submittedQuote ? (
            <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-lg">
              <div className="flex items-start gap-gutter-md">
                <span className="material-symbols-outlined text-4xl text-light-secondary shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                    Registro {submittedQuote.code} · Vigencia 12/12/2026
                  </span>
                  <h3 className="font-headline text-headline-md text-light-primary">
                    Solicitud recibida correctamente
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Hemos registrado tu requerimiento para <strong>{getSpecialtyName(submittedQuote.specialty)}</strong> en{' '}
                    <strong>{submittedQuote.district}</strong>. Nuestro equipo técnico de Decohonor EIRL te contactará al{' '}
                    <span className="tabular-nums">{submittedQuote.phone}</span> para confirmar medidas y visita en obra.
                  </p>
                </div>
              </div>

              <div className="p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div>
                  <span className="block font-label text-label-sm uppercase text-light-on-surface-variant">
                    Especialidad
                  </span>
                  <span className="font-title text-title-md text-light-primary">
                    {getSpecialtyName(submittedQuote.specialty)}
                  </span>
                </div>
                <div>
                  <span className="block font-label text-label-sm uppercase text-light-on-surface-variant">
                    Metrado referencial
                  </span>
                  <span className="font-title text-title-md text-light-primary tabular-nums">
                    {submittedQuote.quantity} {submittedQuote.specialty === 'melamina' ? 'ml' : 'm²'}
                  </span>
                </div>
                <div>
                  <span className="block font-label text-label-sm uppercase text-light-on-surface-variant">
                    Rango referencial
                  </span>
                  <span className="font-title text-title-md text-light-secondary tabular-nums">
                    {formatSoles(submittedQuote.estimateMin)} – {formatSoles(submittedQuote.estimateMax)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setSubmittedQuote(null)}
                  className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg cursor-pointer"
                >
                  Realizar otra cotización
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('historial')}
                  className="px-gutter-lg py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container font-label text-label-lg cursor-pointer"
                >
                  Ver mis solicitudes
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
              {/* Left Column: Configurator */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                {/* Specialty */}
                <div className="flex flex-col gap-gutter-sm">
                  <label className="font-title text-title-md text-light-primary">
                    1. Línea de servicio
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                    {SPECIALTY_OPTIONS.map((opt) => {
                      const active = specialty === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSpecialtyChange(opt.id)}
                          aria-pressed={active}
                          className={`p-gutter-sm rounded border text-left flex flex-col gap-1 transition-colors duration-state-change cursor-pointer ${
                            active
                              ? 'bg-light-primary text-light-on-primary border-light-primary'
                              : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                          }`}
                        >
                          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                            {opt.icon}
                          </span>
                          <span className="font-label text-label-sm leading-tight">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Environment */}
                <div className="flex flex-col gap-gutter-sm">
                  <label className="font-title text-title-md text-light-primary">
                    2. Condición del ambiente
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                    {ENV_OPTIONS.map((opt) => {
                      const active = environment === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setEnvironment(opt.id)}
                          aria-pressed={active}
                          className={`p-gutter-sm rounded border text-left flex flex-col gap-0.5 transition-colors duration-state-change cursor-pointer ${
                            active
                              ? 'bg-amber-soft text-light-secondary border-light-secondary'
                              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                          }`}
                        >
                          <span className="font-label text-label-lg">{opt.label}</span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {opt.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity & Tier */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="quote-quantity" className="font-title text-title-md text-light-primary">
                      3. {unitConfig.label}
                    </label>
                    <div className="flex items-center gap-gutter-sm">
                      <input
                        id="quote-quantity"
                        type="range"
                        min={unitConfig.min}
                        max={unitConfig.max}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="flex-1 accent-light-primary cursor-pointer"
                      />
                      <input
                        type="number"
                        aria-label={unitConfig.label}
                        min={unitConfig.min}
                        max={unitConfig.max}
                        value={quantity}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (!Number.isNaN(v)) {
                            setQuantity(Math.max(unitConfig.min, Math.min(unitConfig.max, v)));
                          }
                        }}
                        className="w-20 px-2.5 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-mono text-body-md text-light-primary tabular-nums text-right"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="quote-tier" className="font-title text-title-md text-light-primary">
                      4. Nivel de acabado
                    </label>
                    <select
                      id="quote-tier"
                      value={tier}
                      onChange={(e) => setTier(e.target.value as FinishTier)}
                      className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface"
                    >
                      {TIER_OPTIONS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* District & Contact */}
                <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
                  <h3 className="font-title text-title-md text-light-primary">
                    5. Datos para confirmar visita o presupuesto formal
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="client-name" className="font-label text-label-sm text-light-on-surface">
                        Nombre completo o empresa *
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ej. María Fernanda Torres"
                        className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                      />
                      {errors.clientName && (
                        <span className="font-body text-body-sm text-light-error">{errors.clientName}</span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="client-district" className="font-label text-label-sm text-light-on-surface">
                        Distrito de la obra
                      </label>
                      <select
                        id="client-district"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface"
                      >
                        {LIMA_DISTRICTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="client-phone" className="font-label text-label-sm text-light-on-surface">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ej. 987654321"
                        className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface tabular-nums focus:outline-2 focus:outline-light-primary"
                      />
                      {errors.phone && (
                        <span className="font-body text-body-sm text-light-error">{errors.phone}</span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="client-email" className="font-label text-label-sm text-light-on-surface">
                        Correo electrónico *
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                      />
                      {errors.email && (
                        <span className="font-body text-body-sm text-light-error">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="client-notes" className="font-label text-label-sm text-light-on-surface">
                      Detalle adicional (medidas aproximadas, estado actual o horario)
                    </label>
                    <textarea
                      id="client-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. Departamento habitado, requerimos protección de piso laminado y pintura lavable en sala y pasadizo."
                      className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Live Estimate Summary */}
              <aside className="lg:col-span-5 flex flex-col gap-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg h-fit">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Estimado referencial
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    Al 12/12/2026
                  </span>
                </div>

                <div className="py-gutter-md border-y border-light-outline-variant">
                  <p className="font-headline text-headline-lg text-light-primary tabular-nums">
                    {formatSoles(estimate.min)} – {formatSoles(estimate.max)}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    Incluye mano de obra especializada, preparación de superficie y supervisión formal de Decohonor EIRL.
                  </p>
                </div>

                <div className="p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-secondary shrink-0" aria-hidden="true">
                    tips_and_updates
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {materialRecommendation}
                  </p>
                </div>

                {currentLine && (
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-light-primary">
                      Alcance incluido en {currentLine.title}
                    </span>
                    <ul className="flex flex-col gap-1.5">
                      {currentLine.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 font-body text-body-sm text-light-on-surface">
                          <span className="material-symbols-outlined text-body-md text-light-secondary shrink-0 mt-0.5" aria-hidden="true">
                            check
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change cursor-pointer"
                >
                  <span className="font-label text-label-lg">Solicitar cotización formal</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </aside>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
