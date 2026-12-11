import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-28 sm:px-6 md:py-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-gold)]/40 bg-[var(--bg-canvas)] font-serif-editorial text-xl italic text-[var(--accent-gold)]">
                GT
              </span>
              <div>
                <p className="font-display text-base font-bold">{profile.name}</p>
                <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Tecnólogo em DSM • FATEC Cotia (2026)
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Construindo software claro, rápido e útil para pessoas reais — da arquitetura de dados
              ao deploy em produção.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm md:col-span-4 md:justify-end">
            <Link
              to="/"
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
            >
              Início
            </Link>
            <Link
              to="/projetos"
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
            >
              Projetos
            </Link>
            <Link
              to="/sobre"
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
            >
              Sobre
            </Link>
            <Link
              to="/contato"
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
            >
              Contato
            </Link>
          </div>

          <div className="flex items-center gap-2.5 md:col-span-2 md:justify-end">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Enviar e-mail"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} Gustavo Toledo</span>
            <span className="hidden sm:inline">•</span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1 font-mono-tech transition-colors hover:text-[var(--accent-gold)]"
            >
              {profile.email}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
          >
            Topo
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
