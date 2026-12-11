import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  Moon,
  Play,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { useTheme } from '../context/ThemeContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onCopyEmail }) => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedLocal, setCopiedLocal] = useState(false);

  const items = useMemo<CommandItem[]>(() => {
    const nav: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Navegação',
        label: 'Ir para Início',
        subtitle: 'Visão geral e destaques',
        icon: <Home className="h-4 w-4" />,
        action: () => navigate('/'),
      },
      {
        id: 'nav-projetos',
        group: 'Navegação',
        label: 'Página de Projetos',
        subtitle: 'Todos os sistemas com filtros e links',
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => navigate('/projetos'),
      },
      {
        id: 'nav-sobre',
        group: 'Navegação',
        label: 'Sobre & Graduação FATEC',
        subtitle: 'Formado em Jul/2026 • 6/6 ciclos concluídos',
        icon: <GraduationCap className="h-4 w-4" />,
        action: () => navigate('/sobre'),
      },
      {
        id: 'nav-contato',
        group: 'Navegação',
        label: 'Entrar em Contato',
        subtitle: 'Formulário direto e canais',
        icon: <Mail className="h-4 w-4" />,
        action: () => navigate('/contato'),
      },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projetos',
      label: p.title,
      subtitle: `${p.category} • ${p.year}`,
      icon: <ArrowRight className="h-4 w-4" />,
      action: () => navigate(`/projetos/${p.slug}`),
    }));

    const quickActions: CommandItem[] = [
      {
        id: 'act-email',
        group: 'Ações Rápidas',
        label: copiedLocal ? 'E-mail copiado!' : 'Copiar E-mail de Gustavo',
        subtitle: profile.email,
        icon: copiedLocal ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />,
        action: () => {
          onCopyEmail();
          setCopiedLocal(true);
          setTimeout(() => setCopiedLocal(false), 1800);
        },
      },
      {
        id: 'act-theme',
        group: 'Ações Rápidas',
        label: theme === 'dark' ? 'Mudar para Tema Claro' : 'Mudar para Tema Escuro',
        subtitle: 'Alternar paleta visual',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        action: () => toggleTheme(),
      },
      {
        id: 'act-github',
        group: 'Redes',
        label: 'Abrir GitHub',
        subtitle: 'github.com/gustavo03toledo',
        icon: <Github className="h-4 w-4" />,
        action: () => window.open(profile.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Redes',
        label: 'Abrir LinkedIn',
        subtitle: 'Perfil profissional',
        icon: <Linkedin className="h-4 w-4" />,
        action: () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    const demoItems: CommandItem[] = projects
      .filter((p) => p.hasInteractiveDemo)
      .map((p) => ({
        id: `demo-${p.slug}`,
        group: 'Demos Interativas',
        label: `Testar Demo: ${p.shortTitle}`,
        subtitle: 'Sandbox seguro com dados fictícios',
        icon: <Play className="h-4 w-4" />,
        action: () => navigate(`/projetos/${p.slug}/demo`),
      }));

    const liveItems: CommandItem[] = projects
      .filter((p) => p.liveUrl && !p.restrictedAccess)
      .slice(0, 4)
      .map((p) => ({
        id: `live-${p.slug}`,
        group: 'Abrir Online (Vercel)',
        label: `Abrir ${p.shortTitle}`,
        subtitle: p.liveUrl,
        icon: <ExternalLink className="h-4 w-4" />,
        action: () => window.open(p.liveUrl!, '_blank', 'noopener,noreferrer'),
      }));

    return [...nav, ...demoItems, ...projectItems, ...liveItems, ...quickActions];
  }, [navigate, theme, toggleTheme, onCopyEmail, copiedLocal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        (i.subtitle && i.subtitle.toLowerCase().includes(q)) ||
        i.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        if (filtered[selectedIndex].id !== 'act-email') {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/65 px-3 pb-3 pt-16 backdrop-blur-sm sm:items-start sm:px-4 sm:pt-28"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent-gold)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar páginas, projetos, tecnologias ou ações..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Fechar busca"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  Nenhum comando encontrado para &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.action();
                        if (item.id !== 'act-email') onClose();
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          isSelected
                            ? 'border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                        }`}
                      >
                        {item.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{item.label}</p>
                        {item.subtitle && (
                          <p className="truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                      <span className="hidden rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)] sm:inline">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
              <span>↑↓ navegar • Enter abrir</span>
              <span>ESC fechar</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
