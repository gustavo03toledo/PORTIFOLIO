import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

type CommandKey = 'whoami' | 'formacao' | 'stack' | 'foco';

const commandOutputs: Record<
  CommandKey,
  { cmd: string; lines: { key: string; value: string; accent?: boolean }[] }
> = {
  whoami: {
    cmd: 'cat perfil.json',
    lines: [
      { key: 'nome', value: '"Gustavo Toledo"' },
      { key: 'cargo', value: '"Desenvolvedor Full Stack"', accent: true },
      { key: 'base', value: '"Cotia, SP — Brasil"' },
      { key: 'estilo', value: '"Menos burocracia, mais produto no ar"' },
    ],
  },
  formacao: {
    cmd: 'check --diploma',
    lines: [
      { key: 'curso', value: '"Desenvolvimento de Software Multiplataforma"' },
      { key: 'instituicao', value: '"FATEC Cotia"' },
      { key: 'status', value: '"CONCLUÍDO (Julho/2026) ✓"', accent: true },
      { key: 'ciclos', value: '6 / 6 (100% da grade completa)' },
    ],
  },
  stack: {
    cmd: 'ls ./tecnologias',
    lines: [
      { key: 'front', value: '["React 19", "TypeScript", "Tailwind", "Vite"]' },
      { key: 'back', value: '["Node.js", "Express", "Serverless", "GAS"]' },
      { key: 'mobile', value: '["React Native", "Expo"]' },
      { key: 'dados', value: '["PostgreSQL", "MySQL", "MongoDB"]', accent: true },
    ],
  },
  foco: {
    cmd: 'git log --oneline -n 3',
    lines: [
      { key: 'case_01', value: '"SGE-FATEC — ~900 docs de estágio/ano"', accent: true },
      { key: 'escolar', value: '"Gestão Escolar & Chamada (Uso Interno LGPD)"' },
      { key: 'disp', value: '"Aberto a times de produto e projetos"' },
    ],
  },
};

export const InteractiveTerminal: React.FC = () => {
  const [active, setActive] = useState<CommandKey>('formacao');
  const current = commandOutputs[active];

  return (
    <SpotlightCard className="h-full">
      <div className="flex h-full flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[var(--accent-gold)]" />
            <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
              gustavo@fatec-dsm:~$
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#A83244]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4A373]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
          </div>
        </div>

        {/* Interactive command tabs */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {(Object.keys(commandOutputs) as CommandKey[]).map((key) => {
            const isActive = active === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActive(key)}
                className={`relative rounded-lg px-2.5 py-1 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#111]'
                    : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="terminal-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-[var(--accent-gold)]"
                  />
                )}
                <span className="relative z-10">{key}</span>
              </button>
            );
          })}
        </div>

        {/* Terminal output */}
        <div className="mt-4 flex-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 font-mono-tech text-xs">
          <div className="text-[var(--text-muted)]">
            <span className="text-[var(--accent-emerald)]">$</span> {current.cmd}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-3 space-y-2"
            >
              {current.lines.map((line) => (
                <div key={line.key} className="flex flex-wrap gap-x-2 break-words leading-relaxed">
                  <span className="shrink-0 text-[var(--text-muted)]">{line.key}:</span>
                  <span
                    className={`min-w-0 break-words ${
                      line.accent
                        ? 'font-semibold text-[var(--accent-emerald)]'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {line.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SpotlightCard>
  );
};
