import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Lock,
  MapPin,
  MoveHorizontal,
  Play,
  Sparkles,
} from 'lucide-react';
import profilePhoto from '../assets/profile-photo.jpeg';
import { profile, stackRibbonRow1, stackRibbonRow2 } from '../data/profile';
import { projects } from '../data/projects';
import { SpotlightCard } from '../components/SpotlightCard';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectPreview } from '../components/ProjectPreview';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

interface HomeProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export const Home: React.FC<HomeProps> = ({ onCopyEmail, emailCopied }) => {
  const navigate = useNavigate();
  const flagshipProject = projects.find((p) => p.flagship);
  const featuredProjects = projects.filter((p) => p.featured && !p.flagship);

  return (
    <div className="relative w-full overflow-x-clip">
      {/* Ambient Hero Glows */}
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[560px] w-full max-w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#8B2635]/18 via-[#D4A373]/10 to-transparent blur-3xl" />

      {/* =========================================================
          MOBILE-ONLY BESPOKE EDITORIAL HERO (< 768px)
          Designed for thumb-zone UX & immediate visual presence
         ========================================================= */}
      <section className="mx-auto max-w-md px-4 pt-20 pb-10 md:hidden">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Compact Editorial Portrait Card Above the Fold */}
          <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[#0E0E10] shadow-2xl shadow-black/45">
            <div className="aspect-[16/11] w-full overflow-hidden">
              <img
                src={profilePhoto}
                alt="Foto de perfil de Gustavo Toledo"
                className="h-full w-full scale-[1.08] object-cover object-[50%_15%]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20" />

            {/* Top Floating Graduation Pill */}
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-black/65 px-3 py-1 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono-tech text-[10px] font-medium text-emerald-300">
                Formado • FATEC Cotia &apos;26
              </span>
            </div>

            {/* Bottom Portrait Caption */}
            <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between text-[#F5F2EB]">
              <div>
                <p className="font-mono-tech text-[9.5px] uppercase tracking-widest text-[#D4A373]">
                  Full Stack &amp; Automação
                </p>
                <p className="font-display text-lg font-bold leading-tight">Gustavo Toledo</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono-tech text-[10px] text-white/90 backdrop-blur-md">
                <MapPin className="h-3 w-3 text-[#D4A373]" />
                Cotia, SP
              </span>
            </div>
          </div>

          {/* Editorial Headline & Copy */}
          <h1 className="mt-6 font-display text-[2rem] font-bold leading-[1.08] tracking-tight">
            {profile.hero.titleLine1}{' '}
            <span className="font-serif-editorial text-[1.18em] font-normal italic text-[var(--accent-gold)]">
              {profile.hero.titleAccent}
            </span>{' '}
            {profile.hero.titleLine2}
          </h1>

          <p className="mt-3.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
            {profile.hero.description}
          </p>

          {/* Ergonomic Thumb-Zone Action Stack */}
          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => navigate('/projetos')}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] py-3.5 text-sm font-semibold text-[var(--bg-canvas)] shadow-lg shadow-black/25 active:scale-[0.98] transition-transform cursor-pointer"
            >
              Explorar Projetos
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-12 gap-2">
              <button
                type="button"
                onClick={onCopyEmail}
                className="col-span-8 flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] py-3 text-xs font-medium text-[var(--text-primary)] active:scale-[0.98] transition-transform cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    E-mail copiado!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                    Copiar E-mail
                  </>
                )}
              </button>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Gustavo Toledo"
                className="col-span-2 flex items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] active:scale-95"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Gustavo Toledo"
                className="col-span-2 flex items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] active:scale-95"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Elevated 2x2 Mobile Metric Tiles */}
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-3"
              >
                <div className="flex items-baseline justify-between gap-1">
                  <p className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    {metric.value}
                  </p>
                  <p className="font-mono-tech text-[10px] font-medium text-[var(--accent-gold)]">
                    {metric.label}
                  </p>
                </div>
                <p className="mt-0.5 truncate text-[10.5px] text-[var(--text-muted)]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          DESKTOP HERO (>= 768px) — 100% UNCHANGED
         ========================================================= */}
      <section className="mx-auto hidden max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24 md:block">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Graduation + Live Availability Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
                {profile.graduation.status} • FATEC Cotia (Jul/2026)
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.55rem]">
              {profile.hero.titleLine1}{' '}
              <span className="font-serif-editorial text-[1.16em] font-normal italic text-[var(--accent-gold)]">
                {profile.hero.titleAccent}
              </span>{' '}
              {profile.hero.titleLine2}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.hero.description}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={() => navigate('/projetos')}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-canvas)] shadow-lg shadow-black/20 transition-opacity hover:opacity-95 cursor-pointer"
              >
                Explorar Projetos
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    E-mail copiado!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar E-mail
                  </>
                )}
              </MagneticButton>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Gustavo Toledo"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Gustavo Toledo"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Compact Metrics Row */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-4">
              {profile.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[var(--accent-gold)]">
                    {metric.label}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">{metric.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Editorial Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-[var(--accent-gold)]/20" />
              <div className="pointer-events-none absolute -right-6 -bottom-6 h-44 w-44 rounded-full bg-[#8B2635]/30 blur-3xl" />
              <div className="pointer-events-none absolute -top-6 -left-6 h-36 w-36 rounded-full bg-[#D4A373]/20 blur-3xl" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[#0E0E10] shadow-2xl shadow-black/40">
                <img
                  src={profilePhoto}
                  alt="Foto de perfil de Gustavo Toledo"
                  className="h-full w-full scale-[1.06] object-cover object-[50%_15%] transition-transform duration-700 hover:scale-[1.09]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-[#F5F2EB]">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#D4A373]">
                      Engenharia Multiplataforma
                    </p>
                    <p className="font-display text-lg font-bold leading-tight">Gustavo Toledo</p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-white/70">
                      <MapPin className="h-3 w-3 text-[#D4A373]" />
                      {profile.location}
                    </p>
                  </div>
                  <Link
                    to="/sobre"
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono-tech text-[10px] text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    Diploma
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Floating Graduation Credential Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-3 z-20 flex items-center gap-2.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/92 px-3.5 py-2.5 shadow-xl backdrop-blur-xl sm:-right-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-tech text-[10px] font-semibold uppercase text-emerald-500">
                    Formado 2026
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    FATEC Cotia • 6/6
                  </p>
                </div>
              </motion.div>

              {/* Floating Production Tag */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -left-3 bottom-24 z-20 hidden items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/92 px-3.5 py-2 shadow-xl backdrop-blur-xl sm:flex sm:-left-6"
              >
                <Sparkles className="h-4 w-4 text-[var(--accent-gold)]" />
                <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
                  React • TS • Node • Expo
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* KINETIC STACK MARQUEE */}
      <section className="marquee-wrapper overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-4 md:py-5">
        <div className="flex w-max animate-marquee-left gap-2.5 md:gap-3">
          {[...stackRibbonRow1, ...stackRibbonRow1].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-mono-tech text-[11px] text-[var(--text-secondary)] md:gap-2.5 md:px-4 md:text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
              {item}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex w-max animate-marquee-right gap-2.5 md:mt-3 md:gap-3">
          {[...stackRibbonRow2, ...stackRibbonRow2].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-mono-tech text-[11px] text-[var(--text-muted)] md:gap-2.5 md:px-4 md:text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-wine)]" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* BENTO OVERVIEW: GRADUATION + INTERACTIVE TERMINAL + PRINCIPLES */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-gold)] md:text-xs">
              01 / Credenciais &amp; Abordagem
            </p>
            <h2 className="mt-2 font-display text-[1.65rem] font-bold leading-tight tracking-tight sm:text-4xl">
              Formação concluída,{' '}
              <span className="font-serif-editorial text-[1.15em] font-normal italic text-[var(--accent-gold)]">
                entrega real
              </span>
              .
            </h2>
          </div>
          <Link
            to="/sobre"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] transition-transform hover:translate-x-0.5 md:text-sm"
          >
            Ver jornada completa e os 6 ciclos
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 md:mt-10 md:gap-5 lg:grid-cols-12">
          {/* Graduation Highlight Card */}
          <div className="min-w-0 lg:col-span-7">
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col justify-between p-5 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[11px] font-medium text-emerald-500 md:gap-2 md:text-xs">
                      <Award className="h-3.5 w-3.5" />
                      Diploma Concluído • Jul/2026
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)] md:text-xs">
                      100% Concluído
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight sm:mt-5 sm:text-3xl">
                    {profile.graduation.degree}
                  </h3>
                  <p className="mt-1 font-mono-tech text-xs text-[var(--accent-gold)] sm:text-sm">
                    {profile.graduation.institution}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)] sm:mt-4 sm:text-sm">
                    {profile.graduation.summary}
                  </p>
                </div>

                {/* Visual 6/6 Cycles Progress Bar */}
                <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 sm:mt-7 sm:p-4">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      Grade Curricular Completa
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-emerald-500">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      6 / 6 Ciclos
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-6 gap-1.5">
                    {[1, 2, 3, 4, 5, 6].map((cycle) => (
                      <div key={cycle} className="space-y-1">
                        <div className="h-2 rounded-full bg-gradient-to-r from-[#D4A373] to-[#10B981]" />
                        <p className="text-center font-mono-tech text-[10px] text-[var(--text-muted)]">
                          C{cycle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Interactive CLI Inspector */}
          <div className="min-w-0 lg:col-span-5">
            <InteractiveTerminal />
          </div>

          {/* Desktop 3 Engineering Principles (>= md) */}
          {profile.story.principles.map((item) => (
            <div key={item.index} className="hidden md:block lg:col-span-4">
              <SpotlightCard className="h-full">
                <div className="p-6">
                  <span className="font-mono-tech text-xs text-[var(--accent-gold)]">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>

        {/* Mobile Horizontal Swipe Strip for Principles (outside CSS Grid to prevent min-width overflow!) */}
        <div className="mt-4 -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar md:hidden">
          {profile.story.principles.map((item) => (
            <div key={item.index} className="w-[80vw] max-w-[300px] shrink-0 snap-center">
              <SpotlightCard className="h-full">
                <div className="p-5">
                  <span className="font-mono-tech text-xs text-[var(--accent-gold)]">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-gold)] md:text-xs">
              02 / Projetos em Produção
            </p>
            <h2 className="mt-2 font-display text-[1.65rem] font-bold leading-tight tracking-tight sm:text-4xl">
              Sistemas que já estão{' '}
              <span className="font-serif-editorial text-[1.15em] font-normal italic text-[var(--accent-gold)]">
                rodando no mundo real
              </span>
            </h2>
          </div>

          <Link
            to="/projetos"
            className="hidden items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] md:inline-flex"
          >
            <Layers className="h-4 w-4 text-[var(--accent-gold)]" />
            Ver todos os {projects.length} projetos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Flagship Case Study Spotlight (SGE-FATEC) */}
        {flagshipProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="mt-7 md:mt-10"
          >
            <SpotlightCard className="group border-[var(--border-strong)]">
              <div className="grid gap-5 p-4 sm:p-8 md:gap-6 lg:grid-cols-12 lg:items-center">
                <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] lg:col-span-5">
                  <ProjectPreview variant={flagshipProject.preview} />
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-[var(--accent-gold)] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#111]">
                      Destaque Principal • Case 01
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] px-3 py-1 font-mono-tech text-[10px] text-[var(--accent-gold)]">
                      <Lock className="h-3 w-3" />
                      Uso Institucional • FATEC
                    </span>
                  </div>

                  <Link to={`/projetos/${flagshipProject.slug}`} className="mt-3.5 block md:mt-4">
                    <h3 className="font-display text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-[var(--accent-gold)] sm:text-3xl">
                      {flagshipProject.title}
                    </h3>
                  </Link>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)] md:mt-3 md:text-sm">
                    {flagshipProject.summary}
                  </p>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {[
                      'Portal do Aluno com status em tempo real',
                      'Dashboard administrativa de triagem e prazos',
                      'Notificações automáticas via Gmail API',
                      'Arquivamento estruturado no Google Drive',
                    ].map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 text-xs text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 md:mt-5">
                    {flagshipProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center md:mt-6 md:gap-3">
                    {flagshipProject.hasInteractiveDemo && (
                      <Link
                        to={`/projetos/${flagshipProject.slug}/demo`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent-gold)] px-5 py-3 text-xs font-bold text-[#111] transition-transform hover:scale-[1.03] sm:w-auto sm:rounded-full sm:py-2.5"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        Testar Demo Interativa
                      </Link>
                    )}
                    <Link
                      to={`/projetos/${flagshipProject.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] px-5 py-3 text-xs font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.03] sm:w-auto sm:rounded-full sm:py-2.5"
                    >
                      Ler Estudo de Caso Completo
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={flagshipProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto sm:rounded-full sm:py-2.5"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* MOBILE Horizontal Swipe Carousel for Featured Projects (< md) */}
        <div className="mt-6 md:hidden">
          <div className="mb-3 flex items-center justify-between font-mono-tech text-[10.5px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MoveHorizontal className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              Arraste para explorar os cases
            </span>
            <span>{featuredProjects.length} destaques</span>
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 no-scrollbar">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.slug}
                className="w-[86vw] max-w-[345px] shrink-0 snap-center"
              >
                <ProjectCard project={project} index={idx} />
              </div>
            ))}
          </div>

          <Link
            to="/projetos"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] py-3.5 text-xs font-semibold text-[var(--text-primary)] active:scale-[0.98]"
          >
            <Layers className="h-4 w-4 text-[var(--accent-gold)]" />
            Ver catálogo completo ({projects.length} projetos)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* DESKTOP 2x2 Grid (>= md) — 100% UNCHANGED */}
        <div className="mt-6 hidden gap-6 md:grid md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </section>

      {/* EDITORIAL CTA SECTION */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 md:pb-24 md:pt-8">
        <SpotlightCard className="border-[var(--border-strong)]">
          <div className="relative overflow-hidden p-6 sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#D4A373]/18 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#8B2635]/20 blur-3xl" />

            <div className="relative z-10 grid gap-6 md:gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-gold)] md:text-xs">
                  03 / Próximo Passo
                </p>
                <h2 className="mt-2.5 font-display text-2xl font-bold leading-snug tracking-tight sm:mt-3 sm:text-4xl">
                  Precisa de alguém que entenda o processo e{' '}
                  <span className="font-serif-editorial text-[1.15em] font-normal italic text-[var(--accent-gold)]">
                    coloque o sistema no ar
                  </span>
                  ?
                </h2>
                <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-[var(--text-secondary)] sm:mt-4 sm:text-base">
                  Estou disponível para integrar times de engenharia Full Stack ou desenvolver
                  aplicações web, mobile e automações sob medida. Vamos conversar sem enrolação.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3 lg:col-span-4 lg:justify-end">
                <MagneticButton
                  onClick={() => navigate('/contato')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-canvas)] sm:w-auto sm:rounded-full cursor-pointer"
                >
                  Iniciar Conversa
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto sm:rounded-full"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
};
