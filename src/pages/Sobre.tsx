import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import profilePhoto from '../assets/profile-photo.jpeg';
import { academicCycles, profile, skillGroups } from '../data/profile';
import { SpotlightCard } from '../components/SpotlightCard';

export const Sobre: React.FC = () => {
  const [selectedCycle, setSelectedCycle] = useState<number>(5); // Default to 6º ciclo (Conclusão)

  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 pt-22 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
      {/* Editorial Story Hero */}
      <section className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-3 hidden rounded-[2rem] border border-[var(--accent-gold)]/20 md:block" />
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[#0E0E10] shadow-2xl md:aspect-[4/5]">
              <img
                src={profilePhoto}
                alt="Gustavo Toledo"
                className="h-full w-full scale-[1.06] object-cover object-[50%_15%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-xs text-white">
                <span className="inline-flex items-center gap-1.5 font-mono-tech">
                  <MapPin className="h-3.5 w-3.5 text-[#D4A373]" />
                  {profile.location}
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono-tech text-[10px] text-emerald-300 backdrop-blur-md">
                  Formado • Jul/2026
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-gold)]">
            Sobre Gustavo Toledo
          </p>
          <h1 className="mt-2.5 font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight sm:mt-3 sm:text-5xl">
            De processos manuais ao{' '}
            <span className="font-serif-editorial text-[1.15em] font-normal italic text-[var(--accent-gold)]">
              software que resolve de verdade
            </span>
            .
          </h1>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {profile.story.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
            <Link
              to="/projetos"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)] transition-transform hover:scale-[1.02] sm:w-auto sm:rounded-full"
            >
              Explorar Projetos
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contato"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto sm:rounded-full"
            >
              Falar Comigo
            </Link>
          </div>
        </motion.div>
      </section>

      {/* GRADUATION DIPLOMA SHOWCASE */}
      <section className="mt-20">
        <SpotlightCard className="border-[var(--border-strong)]">
          <div className="relative overflow-hidden p-6 sm:p-10">
            <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-12 h-60 w-60 rounded-full bg-[#D4A373]/15 blur-3xl" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3.5 py-1 font-mono-tech text-xs font-semibold text-emerald-500">
                  <GraduationCap className="h-4 w-4" />
                  GRADUAÇÃO CONCLUÍDA • DIPLOMA SUPERIOR
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                  {profile.graduation.degree}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent-gold)]">
                    <Award className="h-4 w-4" />
                    {profile.graduation.institution}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarCheck2 className="h-4 w-4 text-emerald-500" />
                    Concluído em {profile.graduation.completionDate}
                  </span>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {profile.graduation.summary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/90 p-5 text-center">
                  <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    Progresso Acadêmico
                  </p>
                  <p className="mt-2 font-display text-5xl font-bold text-emerald-500">100%</p>
                  <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                    6 de 6 Ciclos Concluídos
                  </p>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-elevated)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#D4A373] via-emerald-400 to-emerald-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* INTERACTIVE 6-CYCLE TIMELINE */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-gold)]">
              Grade Curricular Completa
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Os 6 ciclos concluídos na FATEC Cotia
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-emerald-500">
            ✓ Todos os semestres finalizados com sucesso
          </p>
        </div>

        {/* Cycle Selector Tabs — Smooth horizontal snap strip on mobile, grid on md+ */}
        <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 no-scrollbar sm:mt-7 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
          {academicCycles.map((cycle, idx) => {
            const isSelected = selectedCycle === idx;
            return (
              <button
                key={cycle.number}
                type="button"
                onClick={() => setSelectedCycle(idx)}
                className={`relative flex min-w-[142px] shrink-0 snap-start flex-col items-start rounded-2xl border p-3.5 text-left transition-all md:min-w-0 cursor-pointer ${
                  isSelected
                    ? 'border-[var(--accent-gold)] bg-[var(--bg-surface-elevated)] shadow-md'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-[var(--accent-gold)]">
                    Ciclo {cycle.number}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <span className="mt-2 line-clamp-1 text-xs font-medium text-[var(--text-primary)]">
                  {cycle.title.split('—')[1]?.trim()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Cycle Detail Panel */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCycle}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
            >
              <SpotlightCard>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-[var(--accent-gold)]" />
                        <h3 className="font-display text-xl font-bold">
                          {academicCycles[selectedCycle].title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {academicCycles[selectedCycle].focus}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 font-mono-tech text-xs font-medium text-emerald-500">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Ciclo Concluído
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {academicCycles[selectedCycle].subjects.map((subject) => (
                      <div
                        key={subject}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]" />
                        <span>{subject}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* TECH STACK MATRIX */}
      <section className="mt-20">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-gold)]">
            Arsenal Técnico
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Tecnologias que uso em produção
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <SpotlightCard key={group.category}>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold">{group.category}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {group.subtitle}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono-tech text-xs ${
                        item.highlight
                          ? 'border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] font-semibold text-[var(--accent-gold)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {item.highlight && <Sparkles className="h-3 w-3" />}
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
};
