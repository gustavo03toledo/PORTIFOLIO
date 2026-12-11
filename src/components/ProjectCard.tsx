import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Lock, Play, ShieldCheck } from 'lucide-react';
import { Project } from '../data/projects';
import { ProjectPreview } from './ProjectPreview';
import { SpotlightCard } from './SpotlightCard';

interface ProjectCardProps {
  project: Project;
  index?: number;
  layout?: 'grid' | 'list';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index = 0,
  layout = 'grid',
}) => {
  const isRestricted = Boolean(project.restrictedAccess);

  if (layout === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: index * 0.05 }}
      >
        <SpotlightCard className="group">
          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] lg:col-span-4">
              <ProjectPreview variant={project.preview} compact />
            </div>

            <div className="flex flex-col justify-between lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-mono-tech text-[var(--accent-gold)]">{project.index}</span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 font-medium text-[var(--text-secondary)]">
                    {project.categoryLabel ?? project.category}
                  </span>
                  {isRestricted ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--accent-gold)]">
                      <Lock className="h-3 w-3" />
                      Uso Interno • LGPD
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {project.status}
                    </span>
                  )}
                  <span className="font-mono-tech text-[var(--text-muted)]">{project.year}</span>
                </div>

                <Link to={`/projetos/${project.slug}`} className="mt-3 block">
                  <h3 className="font-display text-xl font-bold tracking-tight transition-colors group-hover:text-[var(--accent-gold)] sm:text-2xl">
                    {project.title}
                  </h3>
                </Link>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                {project.liveUrl && !isRestricted ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.03]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Acessar ao Vivo
                  </a>
                ) : project.hasInteractiveDemo ? (
                  <Link
                    to={`/projetos/${project.slug}/demo`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-gold)] px-4 py-2 text-xs font-bold text-[#111] transition-transform hover:scale-[1.03]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Testar Demo Interativa
                  </Link>
                ) : (
                  <Link
                    to={`/projetos/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.03]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Ler Estudo de Caso
                  </Link>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  Código
                </a>

                {(project.liveUrl || project.hasInteractiveDemo) && (
                  <Link
                    to={`/projetos/${project.slug}`}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold)] transition-transform hover:translate-x-0.5"
                  >
                    Estudo de Caso
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    );
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <SpotlightCard className="group flex h-full flex-col">
        <div className="flex h-full flex-col">
          {/* Preview Header */}
          <Link
            to={`/projetos/${project.slug}`}
            className="relative block overflow-hidden border-b border-[var(--border-subtle)]"
          >
            <div className="transition-transform duration-500 group-hover:scale-[1.03]">
              <ProjectPreview variant={project.preview} />
            </div>
            <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#F5F2EB] backdrop-blur-md">
                {project.index} / {project.year}
              </span>
              {isRestricted ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/40 bg-black/75 px-2.5 py-1 font-mono-tech text-[10px] text-[#E8C59E] backdrop-blur-md">
                  <Lock className="h-3 w-3" />
                  Acesso Restrito • LGPD
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-black/65 px-2.5 py-1 font-mono-tech text-[10px] text-emerald-300 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {project.status}
                </span>
              )}
            </div>
          </Link>

          {/* Content */}
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-gold)]">
                {project.category}
              </span>
              <Link
                to={`/projetos/${project.slug}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-all group-hover:border-[var(--accent-gold)] group-hover:bg-[var(--accent-gold)] group-hover:text-[#111]"
                aria-label={`Ver detalhes de ${project.title}`}
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <Link to={`/projetos/${project.slug}`} className="mt-2 block">
              <h3 className="font-display text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-[var(--accent-gold)]">
                {project.title}
              </h3>
            </Link>

            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.tagline}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 4 && (
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
                  +{project.tags.length - 4}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
              {project.liveUrl && !isRestricted ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--text-primary)] px-3.5 py-2.5 text-xs font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.02]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Projeto Online
                </a>
              ) : project.hasInteractiveDemo ? (
                <Link
                  to={`/projetos/${project.slug}/demo`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-3.5 py-2.5 text-xs font-bold text-[#111] transition-transform hover:scale-[1.02]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Testar Demo
                </Link>
              ) : (
                <Link
                  to={`/projetos/${project.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--text-primary)] px-3.5 py-2.5 text-xs font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.02]"
                >
                  Ver Estudo de Caso
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
};
