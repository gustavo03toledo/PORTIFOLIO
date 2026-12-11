import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FolderGit2, GraduationCap, Home, Mail } from 'lucide-react';

const dockItems = [
  { label: 'Início', path: '/', icon: Home },
  { label: 'Projetos', path: '/projetos', icon: FolderGit2 },
  { label: 'Sobre', path: '/sobre', icon: GraduationCap },
  { label: 'Contato', path: '/contato', icon: Mail },
];

export const MobileBottomNav: React.FC = () => {
  const { pathname } = useLocation();

  const isActivePath = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <nav
      aria-label="Navegação mobile"
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 box-border w-full max-w-[100vw] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div className="pointer-events-auto mx-auto grid w-full max-w-md grid-cols-4 items-center gap-1 rounded-[1.5rem] border border-[var(--border-strong)] bg-[var(--bg-surface)]/92 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
        {dockItems.map(({ label, path, icon: Icon }) => {
          const active = isActivePath(path);
          return (
            <Link
              key={path}
              to={path}
              className={`relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-[1.1rem] px-1 py-2.5 text-[10px] font-medium transition-colors ${
                active
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] active:scale-95'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-dock-active"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[1.1rem] border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)]"
                />
              )}
              <Icon
                className={`relative z-10 h-[18px] w-[18px] shrink-0 transition-transform duration-200 ${
                  active ? 'scale-110 text-[var(--accent-gold)]' : ''
                }`}
              />
              <span
                className={`relative z-10 max-w-full truncate leading-none ${
                  active ? 'font-semibold text-[var(--accent-gold)]' : ''
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
