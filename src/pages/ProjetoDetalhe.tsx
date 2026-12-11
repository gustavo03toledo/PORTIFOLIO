import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Lock,
  Play,
  ShieldAlert,
  Target,
  Zap,
} from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { ProjectPreview } from '../components/ProjectPreview';
import { SpotlightCard } from '../components/SpotlightCard';

export const ProjetoDetalhe: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-36 pb-24 text-center sm:px-6">
        <p className="font-mono-tech text-xs uppercase text-[var(--accent-gold)]">Erro 404</p>
        <h1 className="mt-3 font-display text-3xl font-bold">Projeto não encontrado</h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          O estudo de caso que você procurou não existe ou foi movido.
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

  return (
    <article className="mx-auto w-full max-w-5xl overflow-x-clip px-4 pt-22 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
      {/* Back breadcrumb */}
      <Link
        to="/projetos"
        className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Voltar para todos os projetos
      </Link>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mt-6"
      >
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="font-mono-tech font-semibold text-[var(--accent-gold)]">
            {project.flagship ? 'DESTAQUE PRINCIPAL • CASE 01' : `PROJETO ${project.index}`}
          </span>
          <span className="text-[var(--text-muted)]">•</span>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-0.5 text-[var(--text-secondary)]">
            {project.categoryLabel ?? project.category}
          </span>
          {isRestricted ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-3 py-0.5 font-mono-tech text-[11px] text-[var(--accent-gold)]">
              <Lock className="h-3 w-3" />
              {project.status} • Acesso Restrito ({project.year})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 font-mono-tech text-[11px] text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {project.status} ({project.year})
            </span>
          )}
        </div>

        <h1 className="mt-3.5 font-display text-[1.75rem] font-bold leading-[1.14] tracking-tight sm:mt-4 sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:mt-4 sm:text-lg">
          {project.summary}
        </p>

        {/* Privacy / LGPD Notice for Restricted Production Systems */}
        {isRestricted && project.privacyNote && (
          <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] p-4 sm:p-5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
            <div className="text-xs leading-relaxed sm:text-sm">
              <p className="font-display font-bold text-[var(--text-primary)]">
                Ambiente em Produção Protegido (LGPD)
              </p>
              <p className="mt-1 text-[var(--text-secondary)]">{project.privacyNote}</p>
            </div>
          </div>
        )}

        {/* Action Links */}
        <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          {project.hasInteractiveDemo && (
            <Link
              to={`/projetos/${project.slug}/demo`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent-gold)] px-6 py-3 text-sm font-bold text-[#111] shadow-lg shadow-black/20 transition-transform hover:scale-[1.03] sm:w-auto sm:rounded-full"
            >
              <Play className="h-4 w-4 fill-current" />
              Testar Demo Interativa
            </Link>
          )}
          {project.liveUrl && !isRestricted && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.03] sm:w-auto sm:rounded-full"
            >
              <ExternalLink className="h-4 w-4" />
              Abrir Aplicação ao Vivo
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] sm:w-auto sm:rounded-full ${
              !project.hasInteractiveDemo && (isRestricted || !project.liveUrl)
                ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]'
            }`}
          >
            <Github className="h-4 w-4" />
            Repositório GitHub
          </a>
          {project.extraRepoUrl && (
            <a
              href={project.extraRepoUrl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto sm:rounded-full"
            >
              <Github className="h-4 w-4" />
              {project.extraRepoUrl.label}
            </a>
          )}
        </div>
      </motion.header>

      {/* Interactive Preview Stage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-10 overflow-hidden rounded-3xl border border-[var(--border-strong)] shadow-2xl shadow-black/25"
      >
        <ProjectPreview variant={project.preview} />
      </motion.div>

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
                Cenário e Problema
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.challenge}
            </p>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[var(--accent-gold)]">
              <Lightbulb className="h-5 w-5" />
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Solução Arquitetada
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.solution}
            </p>
          </div>
        </SpotlightCard>
      </section>

      {/* Application Modules Breakdown (for rich multi-module systems) */}
      {project.modules && project.modules.length > 0 && (
        <section className="mt-6">
          <div className="mb-4 flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Módulos &amp; Arquitetura Funcional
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
                  Recursos Implementados & Decisões Técnicas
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
                  Tecnologias Utilizadas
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

      {/* Previous / Next Case Study Navigation */}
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
            Projeto Anterior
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
            Próximo Projeto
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
