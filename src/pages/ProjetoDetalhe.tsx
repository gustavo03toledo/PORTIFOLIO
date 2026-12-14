import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Loader2,
  Lock,
  MonitorPlay,
  ShieldCheck,
  Target,
  Zap,
} from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { ProjectPreview } from '../components/ProjectPreview';
import { SpotlightCard } from '../components/SpotlightCard';

const SgeFatecDemo = lazy(() =>
  import('../components/demos/SgeFatecDemo').then((m) => ({ default: m.SgeFatecDemo })),
);
const ControleFinanceiroDemo = lazy(() =>
  import('../components/demos/ControleFinanceiroDemo').then((m) => ({
    default: m.ControleFinanceiroDemo,
  })),
);
const GestaoEscolarDemo = lazy(() =>
  import('../components/demos/GestaoEscolarDemo').then((m) => ({ default: m.GestaoEscolarDemo })),
);
const ChamadaEscolarDemo = lazy(() =>
  import('../components/demos/ChamadaEscolarDemo').then((m) => ({ default: m.ChamadaEscolarDemo })),
);

export const ProjetoDetalhe: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    setDemoOpen(false);
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-36 pb-24 text-center sm:px-6">
        <p className="font-mono-tech text-xs uppercase text-[var(--accent-gold)]">Erro 404</p>
        <h1 className="mt-3 font-display text-3xl font-bold">Projeto não encontrado</h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          O projeto que você procurou não existe ou foi movido.
        </p>
        <Link
          to="/projetos"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para Projetos
        </Link>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const isRestricted = Boolean(project.restrictedAccess);

  const renderInteractiveDemo = () => {
    switch (project.slug) {
      case 'sge-fatec-gestao-estagios':
        return <SgeFatecDemo />;
      case 'controle-financeiro-pessoal-familiar':
        return <ControleFinanceiroDemo />;
      case 'sbf-panorama-gestao-escolar':
        return <GestaoEscolarDemo />;
      case 'chamada-escolar-jd-panorama':
        return <ChamadaEscolarDemo />;
      default:
        return null;
    }
  };

  const inlineDemo = renderInteractiveDemo();

  return (
    <article className="mx-auto w-full max-w-5xl overflow-x-clip px-4 pt-22 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
      {/* Back breadcrumb */}
      <Link
        to="/projetos"
        className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Projetos
      </Link>

      {/* Clean Minimal Editorial Header */}
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-5"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono-tech font-semibold text-[var(--accent-gold)]">
            {project.index}
          </span>
          <span className="text-[var(--text-muted)]">•</span>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-0.5 text-[var(--text-secondary)]">
            {project.category}
          </span>
          {isRestricted ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--accent-gold)]">
              <Lock className="h-3 w-3" />
              Uso Interno • {project.year}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {project.status} • {project.year}
            </span>
          )}
        </div>

        <h1 className="mt-3.5 font-display text-[1.8rem] font-bold leading-[1.12] tracking-tight sm:mt-4 sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:mt-4 sm:text-lg">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          {project.liveUrl && !isRestricted && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.03] sm:w-auto sm:rounded-full"
            >
              <ExternalLink className="h-4 w-4" />
              Abrir App
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto sm:rounded-full"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          {project.extraRepoUrl && (
            <a
              href={project.extraRepoUrl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto sm:rounded-full"
            >
              <Github className="h-4 w-4" />
              {project.extraRepoUrl.label}
            </a>
          )}
        </div>
      </motion.header>

      {/* COLLAPSIBLE INTERACTIVE DEMO SHUTTER ("Persiana") */}
      {inlineDemo ? (
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-8 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-lg shadow-black/10"
        >
          <button
            type="button"
            onClick={() => setDemoOpen((prev) => !prev)}
            aria-expanded={demoOpen}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-surface-elevated)]/60 sm:px-6 sm:py-5 cursor-pointer"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                <MonitorPlay className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                  Demonstração interativa
                </p>
                <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                  {demoOpen
                    ? 'Clique para recolher a demonstração'
                    : 'Simulação com dados fictícios • Clique para abrir'}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--text-secondary)] sm:inline-block">
                {demoOpen ? 'Recolher' : 'Abrir'}
              </span>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-transform duration-300 ${
                  demoOpen ? 'rotate-180 border-[var(--accent-gold)] text-[var(--accent-gold)]' : ''
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {demoOpen && (
              <motion.div
                key="demo-shutter"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-[var(--border-subtle)]"
              >
                <div className="bg-[var(--bg-canvas)]/50 p-3 sm:p-5">
                  {project.privacyNote && (
                    <div className="mb-3 flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                      <span>{project.privacyNote}</span>
                    </div>
                  )}
                  <Suspense
                    fallback={
                      <div className="flex items-center justify-center gap-2.5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 text-xs text-[var(--text-secondary)]">
                        <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-gold)]" />
                        <span>Carregando demonstração...</span>
                      </div>
                    }
                  >
                    {inlineDemo}
                  </Suspense>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-8 overflow-hidden rounded-3xl border border-[var(--border-strong)] shadow-2xl shadow-black/20"
        >
          <ProjectPreview variant={project.preview} />
        </motion.div>
      )}

      {/* Architecture Metadata Grid */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
        {project.architecture.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 sm:p-4"
          >
            <p className="font-mono-tech text-[9.5px] uppercase tracking-wider text-[var(--accent-gold)] sm:text-[10px]">
              {item.label}
            </p>
            <p className="mt-1.5 text-xs font-semibold leading-snug text-[var(--text-primary)] sm:text-sm">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* Challenge & Solution */}
      <section className="mt-8 grid gap-5 md:grid-cols-2">
        <SpotlightCard>
          <div className="p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[var(--accent-wine)]">
              <Target className="h-5 w-5" />
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Problema
              </h2>
            </div>
            <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.challenge}
            </p>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[var(--accent-gold)]">
              <Lightbulb className="h-5 w-5" />
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Solução
              </h2>
            </div>
            <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.solution}
            </p>
          </div>
        </SpotlightCard>
      </section>

      {/* Application Modules Breakdown */}
      {project.modules && project.modules.length > 0 && (
        <section className="mt-6">
          <div className="mb-4 flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Módulos
            </h2>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {project.modules.map((mod, idx) => (
              <SpotlightCard key={mod.title}>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                    <span className="rounded-full border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent-gold)]">
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-[var(--text-primary)]">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {mod.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}

      {/* Key Engineering Highlights */}
      <section className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SpotlightCard className="h-full">
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[var(--accent-gold)]">
                <Cpu className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Principais Recursos
                </h2>
              </div>
              <ul className="mt-5 space-y-3.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </div>

        <div className="lg:col-span-4">
          <SpotlightCard className="h-full">
            <div className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2 text-emerald-500">
                  <Zap className="h-5 w-5" />
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Impacto
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.impact}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Tecnologias
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Navegação entre projetos"
        className="mt-12 grid gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2"
      >
        <Link
          to={`/projetos/${prevProject.slug}`}
          className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-gold)]"
        >
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Anterior
          </span>
          <p className="mt-1.5 font-display text-base font-bold group-hover:text-[var(--accent-gold)]">
            {prevProject.title}
          </p>
        </Link>

        <Link
          to={`/projetos/${nextProject.slug}`}
          className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-right transition-colors hover:border-[var(--accent-gold)]"
        >
          <span className="inline-flex items-center justify-end gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
            Próximo
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
          <p className="mt-1.5 font-display text-base font-bold group-hover:text-[var(--accent-gold)]">
            {nextProject.title}
          </p>
        </Link>
      </nav>
    </article>
  );
};
