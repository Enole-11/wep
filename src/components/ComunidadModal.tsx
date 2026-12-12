import { FormEvent, useEffect, useState } from 'react';
import { CommunityPost, ObraCategory } from '../data/decohonorData';

interface ComunidadModalProps {
  isOpen: boolean;
  initialMode: 'espacios' | 'galeria';
  posts: CommunityPost[];
  onAddPost: (post: CommunityPost) => void;
  onClose: () => void;
}

export function ComunidadModal({
  isOpen,
  initialMode,
  posts,
  onAddPost,
  onClose,
}: ComunidadModalProps) {
  const [mode, setMode] = useState<'espacios' | 'galeria'>(initialMode);
  const [filterSpecialty, setFilterSpecialty] = useState<'todos' | ObraCategory>('todos');

  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('Propietario');
  const [specialty, setSpecialty] = useState<ObraCategory>('pintura');
  const [district, setDistrict] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError('');
      setSuccessMsg('');
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPosts = posts.filter((p) => {
    const matchesMode = mode === 'espacios' ? p.type === 'consulta' : p.type === 'proyecto';
    const matchesSpec = filterSpecialty === 'todos' || p.specialty === filterSpecialty;
    return matchesMode && matchesSpec;
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (author.trim().length < 2 || title.trim().length < 4 || content.trim().length < 10) {
      setError('Completa tu nombre, un título breve y una descripción de al menos 10 caracteres.');
      return;
    }

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      type: mode === 'espacios' ? 'consulta' : 'proyecto',
      author: author.trim(),
      role,
      specialty,
      title: title.trim(),
      content: content.trim(),
      district: district.trim() || 'Lima',
      createdAt: '12/12/2026',
    };

    onAddPost(newPost);
    setAuthor('');
    setDistrict('');
    setTitle('');
    setContent('');
    setError('');
    setSuccessMsg(
      mode === 'espacios'
        ? 'Tu consulta ha sido publicada en Espacios Listos — Decohonor.'
        : 'Tu proyecto ha sido agregado a la Galería Colaborativa.'
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="comunidad-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden my-auto max-h-[92vh] flex flex-col">
        <div className="bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <h2 id="comunidad-modal-title" className="font-headline text-title-lg text-light-on-primary">
              Comunidad Digital Decohonor
            </h2>
            <p className="font-mono text-mono-sm text-light-on-primary-container">
              Consejos de cuidado, consultas técnicas y proyectos compartidos
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar comunidad"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-primary-container bg-light-primary-container text-light-on-primary hover:bg-light-secondary transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="border-b border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'espacios'}
              onClick={() => {
                setMode('espacios');
                setSuccessMsg('');
              }}
              className={`px-gutter-md py-1.5 rounded font-label text-label-lg cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'espacios'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
              }`}
            >
              Espacios Listos — Consultas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'galeria'}
              onClick={() => {
                setMode('galeria');
                setSuccessMsg('');
              }}
              className={`px-gutter-md py-1.5 rounded font-label text-label-lg cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'galeria'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
              }`}
            >
              Galería Colaborativa de Proyectos
            </button>
          </div>

          <div className="flex items-center gap-gutter-xs">
            {(['todos', 'pintura', 'melamina', 'aluminio'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterSpecialty(cat)}
                className={`px-3 py-1 rounded-full font-label text-label-sm capitalize cursor-pointer ${
                  filterSpecialty === cat
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="p-gutter-lg overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-light-primary">
              {mode === 'espacios'
                ? 'Consultas y respuestas recientes'
                : 'Experiencias y ambientes terminados'}
            </h3>

            {filteredPosts.length === 0 ? (
              <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface-variant">
                No hay publicaciones registradas en esta categoría todavía. ¡Sé el primero en participar!
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2 font-label text-label-sm text-light-secondary uppercase">
                      <span>{post.specialty}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.district}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{post.createdAt}</span>
                    </div>
                    <h4 className="font-title text-title-md text-light-primary">{post.title}</h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{post.content}</p>
                    <p className="font-body text-body-sm text-light-on-surface">
                      Publicado por <strong>{post.author}</strong> ({post.role})
                    </p>
                    {post.reply && (
                      <div className="mt-1 p-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm text-light-primary">
                        {post.reply}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md h-fit"
          >
            <h3 className="font-title text-title-md text-light-primary">
              {mode === 'espacios' ? 'Realizar consulta técnica' : 'Compartir proyecto terminado'}
            </h3>

            <div className="flex flex-col gap-1">
              <label htmlFor="comm-author" className="font-label text-label-sm text-light-on-surface">
                Tu nombre *
              </label>
              <input
                id="comm-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ej. Jorge Luis Salazar"
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
              />
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <label htmlFor="comm-role" className="font-label text-label-sm text-light-on-surface">
                  Perfil
                </label>
                <select
                  id="comm-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                >
                  <option value="Propietario">Propietario</option>
                  <option value="Maestro de obra">Maestro de obra</option>
                  <option value="Arquitecto aliado">Arquitecto aliado</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="comm-spec" className="font-label text-label-sm text-light-on-surface">
                  Línea
                </label>
                <select
                  id="comm-spec"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value as ObraCategory)}
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                >
                  <option value="pintura">Pintura</option>
                  <option value="melamina">Melamina</option>
                  <option value="aluminio">Aluminio</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="comm-district" className="font-label text-label-sm text-light-on-surface">
                Distrito
              </label>
              <input
                id="comm-district"
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Ej. Surco / San Borja"
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="comm-title" className="font-label text-label-sm text-light-on-surface">
                {mode === 'espacios' ? 'Tema de la consulta *' : 'Nombre del ambiente o proyecto *'}
              </label>
              <input
                id="comm-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  mode === 'espacios'
                    ? 'Ej. Tipo de pintura para pared con humedad'
                    : 'Ej. Cocina en melamina roble y aluminio negro'
                }
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="comm-content" className="font-label text-label-sm text-light-on-surface">
                Descripción *
              </label>
              <textarea
                id="comm-content"
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Cuéntanos el detalle del espacio o los materiales empleados..."
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
              />
            </div>

            {error && <p className="font-body text-body-sm text-light-error">{error}</p>}
            {successMsg && <p className="font-body text-body-sm text-light-primary font-bold">{successMsg}</p>}

            <button
              type="submit"
              className="w-full py-2.5 px-gutter-md rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg cursor-pointer"
            >
              {mode === 'espacios' ? 'Publicar consulta' : 'Compartir proyecto'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
