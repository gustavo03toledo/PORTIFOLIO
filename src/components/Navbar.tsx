import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Command, Moon, Search, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenCommand: () => void;
}

const navLinks = [
  { label: 'Início', path: '/' },
  { label: 'Projetos', path: '/projetos' },
  { label: 'Sobre & Formação', path: '/sobre' },
  { label: 'Contato', path: '/contato' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActivePath = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 box-border w-full max-w-[100vw] px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex w-full max-w-6xl items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 transition-all duration-300 sm:px-4 sm:py-2.5 ${
          scrolled
            ? 'border-[var(--border-strong)] bg-[var(--bg-surface)]/85 shadow-lg shadow-black/15 backdrop-blur-xl'
            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 backdrop-blur-md'
        }`}
      >
        {/* Brand Monogram */}
        <Link to="/" className="group flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-gold)]/40 bg-[var(--bg-canvas)] font-serif-editorial text-base italic text-[var(--accent-gold)] transition-transform group-hover:scale-105 sm:h-9 sm:w-9 sm:text-lg">
            GT
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-[13px] font-bold leading-none tracking-tight sm:text-sm">
              Gustavo Toledo
            </p>
            <p className="mt-0.5 truncate font-mono-tech text-[9.5px] text-[var(--text-muted)] sm:text-[10px]">
              Full Stack • FATEC &apos;26
            </p>
          </div>
        </Link>

        {/* Desktop Navigation — Unchanged */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {navLinks.map((item) => {
            const active = isActivePath(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mobile Quick Search Pill */}
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Abrir busca rápida"
            className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 font-mono-tech text-[11px] text-[var(--text-secondary)] active:scale-95 sm:hidden cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <span>Buscar</span>
          </button>

          {/* Desktop Command Palette Trigger — Unchanged */}
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] sm:inline-flex cursor-pointer"
            title="Abrir paleta de comandos (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <span>Atalhos</span>
            <kbd className="rounded bg-[var(--bg-surface-elevated)] px-1.5 py-0.5 text-[10px]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Alternar tema claro e escuro"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] active:scale-95 sm:h-9 sm:w-9 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
