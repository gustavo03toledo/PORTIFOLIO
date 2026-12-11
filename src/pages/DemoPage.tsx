import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { SgeFatecDemo } from '../components/demos/SgeFatecDemo';
import { ControleFinanceiroDemo } from '../components/demos/ControleFinanceiroDemo';
import { GestaoEscolarDemo } from '../components/demos/GestaoEscolarDemo';
import { ChamadaEscolarDemo } from '../components/demos/ChamadaEscolarDemo';

export const DemoPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const demoProjects = projects.filter((p) => p.hasInteractiveDemo);

  const renderDemo = () => {
    switch (slug) {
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

  const demoContent = renderDemo();

  if (!project || !demoContent) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-32 pb-20 text-center sm:px-6">
        <p className="font-mono-tech text-xs uppercase text-[var(--accent-gold)]">
          Sandbox indisponível
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold">Demonstração não encontrada</h1>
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

  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 pt-22 pb-16 sm:px-6 sm:pt-32 sm:pb-24">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/projetos/${project.slug}`}
          className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar ao Estudo de Caso
        </Link>

        <Link
          to={`/projetos/${project.slug}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-tech text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Ver Arquitetura Completa
        </Link>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-5"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-gold)] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#111]">
            <Sparkles className="h-3 w-3" />
            Demonstração Interativa
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[10px] text-emerald-400">
            <ShieldCheck className="h-3 w-3" />
            Dados 100% Fictícios • Sandbox Isolado (LGPD)
          </span>
        </div>

        <h1 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          Como o sistema real está em uso ativo e manipula dados sensíveis, criei esta demonstração
          interativa fiel rodando 100% no navegador com dados sintéticos para você testar o fluxo na
          prática.
        </p>

        {/* Quick Switcher Between All 4 Interactive Demos */}
        <div className="-mx-4 mt-5 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {demoProjects.map((item) => {
            const active = item.slug === project.slug;
            return (
              <Link
                key={item.slug}
                to={`/projetos/${item.slug}/demo`}
                className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 font-mono-tech text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]'
                }`}
              >
                {item.index}. {item.shortTitle}
              </Link>
            );
          })}
        </div>
      </motion.div>

      {/* Interactive App Stage */}
      <motion.div
        key={project.slug}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-6"
      >
        {demoContent}
      </motion.div>
    </div>
  );
};
