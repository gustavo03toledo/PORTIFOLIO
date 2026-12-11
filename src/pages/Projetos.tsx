import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, LayoutGrid, List, Search, X } from 'lucide-react';
import { projectCategories, ProjectCategory, projects } from '../data/projects';
import { profile } from '../data/profile';
import { ProjectCard } from '../components/ProjectCard';
import { SpotlightCard } from '../components/SpotlightCard';

export const Projetos: React.FC = () => {
  const [category, setCategory] = useState<ProjectCategory>('Todos');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = category === 'Todos' || p.category === category;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 pt-22 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="max-w-3xl"
      >
        <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-gold)] md:text-xs">
          Arquivo Completo • {projects.length} Projetos Selecionados
        </p>
        <h1 className="mt-2.5 font-display text-[1.95rem] font-bold leading-[1.1] tracking-tight sm:mt-3 sm:text-5xl">
          Projetos reais,{' '}
          <span className="font-serif-editorial text-[1.15em] font-normal italic text-[var(--accent-gold)]">
            código aberto e links no ar
          </span>
          .
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          Cada card abaixo conecta diretamente à versão em produção, ao repositório no GitHub e a
          uma página dedicada detalhando o problema, a arquitetura e as decisões técnicas.
        </p>
      </motion.div>

      {/* Filter & Search Toolbar */}
      <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 sm:mt-10 sm:gap-4 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Pills — Horizontal snap strip on mobile, wrap on md+ */}
        <div className="-mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-0.5 no-scrollbar md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
          {projectCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'text-[#111]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[var(--accent-gold)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Search + View Mode */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrar por nome ou stack..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pr-8 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="hidden items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 md:flex">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Visualização em grade"
              className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[var(--bg-surface-elevated)] text-[var(--accent-gold)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Visualização em lista"
              className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[var(--bg-surface-elevated)] text-[var(--accent-gold)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between font-mono-tech text-xs text-[var(--text-muted)]">
        <span>
          Exibindo {filteredProjects.length} de {projects.length} projetos
        </span>
        {(category !== 'Todos' || search) && (
          <button
            type="button"
            onClick={() => {
              setCategory('Todos');
              setSearch('');
            }}
            className="text-[var(--accent-gold)] hover:underline cursor-pointer"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {/* Projects Grid / List */}
      {filteredProjects.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-12 text-center">
          <p className="font-display text-lg font-semibold">Nenhum projeto encontrado</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Tente buscar por &ldquo;React&rdquo;, &ldquo;TypeScript&rdquo;, &ldquo;Drive&rdquo; ou
            &ldquo;Expo&rdquo;.
          </p>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'mt-6 grid gap-6 md:grid-cols-2'
              : 'mt-6 flex flex-col gap-5'
          }
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              layout={viewMode}
            />
          ))}
        </div>
      )}

      {/* GitHub Complete Archive Banner */}
      <div className="mt-14">
        <SpotlightCard>
          <div className="flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--accent-gold)]">
                <Github className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">
                  Quer ver todos os 24 repositórios públicos?
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Inclui laboratórios da FATEC, APIs auxiliares, experimentos em JavaScript e
                  automações em desenvolvimento contínuo.
                </p>
              </div>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.03]"
            >
              Explorar GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};
