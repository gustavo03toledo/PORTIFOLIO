import React from 'react';
import { motion } from 'framer-motion';
import {
  BellRing,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  FileText,
  FolderArchive,
  Gift,
  Lock,
  Package,
  RefreshCw,
  Scale,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { PreviewVariant } from '../data/projects';

interface ProjectPreviewProps {
  variant: PreviewVariant;
  compact?: boolean;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ variant, compact = false }) => {
  const heightClass = compact ? 'h-48' : 'h-56 sm:h-64';

  if (variant === 'sge-fatec') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#161012] via-[#181410] to-[#0B0B0E] p-4 sm:p-5 text-[#F5F2EB] select-none`}
      >
        <div className="pointer-events-none absolute -top-14 -right-10 h-44 w-44 rounded-full bg-[#A83244]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-[#D4A373]/20 blur-3xl" />

        {/* Browser top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#A83244]" />
            <span className="h-2 w-2 rounded-full bg-[#D4A373]" />
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="ml-2 font-mono-tech text-[10px] text-white/55">
              sge-fatec / gestao-de-estagios
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#D4A373]/20 px-2 py-0.5 font-mono-tech text-[9px] text-[#E8C59E]">
            <Scale className="h-2.5 w-2.5" />
            Lei nº 11.788/08
          </span>
        </div>

        {/* Institutional workflow preview */}
        <div className="mt-2.5 grid grid-cols-12 gap-2 sm:mt-3 sm:gap-2.5">
          <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-sm sm:p-3">
            <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[10px]">
              <span className="truncate font-medium text-white/85">Triagem</span>
              <span className="shrink-0 font-mono-tech text-[#34D399]">~900/ano</span>
            </div>

            <div className="mt-2.5 space-y-2">
              {[
                {
                  doc: 'Termo de Compromisso',
                  badge: 'Deferido',
                  tone: 'bg-emerald-500/20 text-emerald-300',
                },
                {
                  doc: 'Termo Aditivo Semestral',
                  badge: 'Em Análise',
                  tone: 'bg-[#D4A373]/20 text-[#E8C59E]',
                },
                {
                  doc: 'Relatório de Atividades',
                  badge: 'Arquivado',
                  tone: 'bg-sky-500/20 text-sky-300',
                },
              ].map((row) => (
                <div
                  key={row.doc}
                  className="flex items-center justify-between rounded-lg border border-white/8 bg-black/25 px-2.5 py-1.5"
                >
                  <span className="truncate text-[10px] text-white/80">{row.doc}</span>
                  <span
                    className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono-tech text-[8px] font-semibold ${row.tone}`}
                  >
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2">
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-xl border border-[#A83244]/35 bg-[#A83244]/15 p-2.5"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#F4B6C0]">
                <BellRing className="h-3.5 w-3.5" />
                <span>Gmail API</span>
              </div>
              <p className="mt-1 text-[9px] leading-snug text-white/65">
                Notificação automática de aprovações e pendências
              </p>
            </motion.div>

            <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#D4A373]">
                <FolderArchive className="h-3.5 w-3.5" />
                <span>Drive + Sheets</span>
              </div>
              <p className="mt-1 flex items-center gap-1 text-[9px] text-[#34D399]">
                <FileCheck2 className="h-3 w-3 shrink-0" />
                <span>Portal do Aluno ativo</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'controle-financeiro') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#071513] via-[#0B171A] to-[#090B0E] p-3.5 text-[#F5F2EB] select-none sm:p-5`}
      >
        <div className="pointer-events-none absolute -top-12 -right-10 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[#D4A373]/18 blur-3xl" />

        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <Wallet className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-mono-tech text-[9.5px] text-white/75 sm:text-[10px]">
              controle-financeiro / execucao-de-caixa
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/18 px-2 py-0.5 font-mono-tech text-[8.5px] text-emerald-300">
            <RefreshCw className="h-2.5 w-2.5" />
            Outbox Sync
          </span>
        </div>

        {/* KPI Row */}
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
            <p className="font-mono-tech text-[8px] uppercase text-white/50">Caixa Real</p>
            <p className="mt-0.5 font-display text-xs font-bold text-white sm:text-sm">R$ 4.820</p>
          </div>
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-2">
            <p className="font-mono-tech text-[8px] uppercase text-emerald-300">Projetado</p>
            <p className="mt-0.5 font-display text-xs font-bold text-emerald-300 sm:text-sm">
              +R$ 1.640
            </p>
          </div>
          <div className="rounded-xl border border-[#D4A373]/25 bg-[#D4A373]/10 p-2">
            <p className="font-mono-tech text-[8px] uppercase text-[#E8C59E]">Reserva</p>
            <p className="mt-0.5 font-display text-xs font-bold text-[#E8C59E] sm:text-sm">
              18% OK
            </p>
          </div>
        </div>

        {/* Mini Combo Chart + Feature Pills */}
        <div className="mt-2.5 grid grid-cols-12 gap-2">
          <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between text-[8.5px] text-white/55">
              <span className="inline-flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-emerald-400" />
                Fluxo Anual
              </span>
              <span className="font-mono-tech text-emerald-300">Recharts</span>
            </div>
            <div className="mt-2 flex h-12 items-end justify-between gap-1.5 px-0.5">
              {[
                { rev: 'h-[78%]', exp: 'h-[56%]' },
                { rev: 'h-[82%]', exp: 'h-[62%]' },
                { rev: 'h-[74%]', exp: 'h-[52%]' },
                { rev: 'h-[92%]', exp: 'h-[58%]' },
                { rev: 'h-[88%]', exp: 'h-[54%]' },
                { rev: 'h-[96%]', exp: 'h-[48%]' },
              ].map((bar, idx) => (
                <div key={idx} className="flex h-full flex-1 items-end gap-0.5">
                  <div className={`w-1/2 rounded-t-sm bg-emerald-400/80 ${bar.rev}`} />
                  <div className={`w-1/2 rounded-t-sm bg-[#D4A373]/75 ${bar.exp}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-1.5">
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2"
            >
              <div className="flex items-center gap-1 text-[9px] font-semibold text-[#7DD3FC]">
                <CreditCard className="h-3 w-3" />
                <span>Cartões Híbridos</span>
              </div>
              <p className="mt-0.5 text-[8px] text-white/55">Parcelas + limite + lote</p>
            </motion.div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
              <div className="flex items-center gap-1 text-[9px] font-semibold text-emerald-300">
                <Users className="h-3 w-3" />
                <span>Divisão Casal</span>
              </div>
              <p className="mt-0.5 text-[8px] text-white/55">50/50 + WhatsApp</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'sbf-panorama') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#141210] via-[#1B1713] to-[#0D0D10] p-4 sm:p-5 text-[#F5F2EB] select-none`}
      >
        <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#D4A373]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#10B981]/15 blur-2xl" />

        {/* Browser chrome */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#A83244]" />
            <span className="h-2 w-2 rounded-full bg-[#D4A373]" />
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="ml-2 font-mono-tech text-[10px] text-white/50">
              sbf-panorama / gestao-escolar
            </span>
          </div>
          <span className="rounded-full bg-[#10B981]/20 px-2 py-0.5 font-mono-tech text-[9px] text-[#34D399]">
            PDF.js + Drive Sync
          </span>
        </div>

        {/* Split dashboard preview */}
        <div className="mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between text-[10px] text-white/60">
              <span>Conferência Bolsa Família</span>
              <span className="font-mono-tech text-[#D4A373]">4º Bimestre</span>
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                { name: 'Fundamental (≥75%)', pct: '92%', bar: 'w-[92%]', color: 'bg-[#10B981]' },
                { name: 'Infantil (≥60%)', pct: '84%', bar: 'w-[84%]', color: 'bg-[#D4A373]' },
                { name: 'SED × Lista Piloto', pct: '100%', bar: 'w-full', color: 'bg-[#38BDF8]' },
              ].map((row) => (
                <div key={row.name}>
                  <div className="flex justify-between text-[9px] text-white/70">
                    <span>{row.name}</span>
                    <span className="font-mono-tech">{row.pct}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full ${row.bar} ${row.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2">
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-xl border border-[#D4A373]/30 bg-[#D4A373]/10 p-2.5"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#E8C59E]">
                <FileText className="h-3.5 w-3.5" />
                <span>Declaração A4</span>
              </div>
              <p className="mt-1 text-[9px] leading-relaxed text-white/60">
                Papel timbrado & emissão em lote
              </p>
            </motion.div>

            <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <div className="font-mono-tech text-[9px] uppercase tracking-wider text-white/40">
                Vínculo NIS
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[10px] text-[#34D399]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Memória ativa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'chamada-escolar') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0B1714] via-[#0E1E1A] to-[#090B0C] p-4 sm:p-5 text-[#F5F2EB] select-none`}
      >
        <div className="pointer-events-none absolute -top-10 right-6 h-36 w-36 rounded-full bg-[#10B981]/20 blur-3xl" />

        <div className="mx-auto max-w-[260px] rounded-2xl border border-white/12 bg-[#0D1311]/90 p-3.5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <p className="font-mono-tech text-[9px] uppercase tracking-wider text-[#34D399]">
                3º ANO B • Manhã
              </p>
              <p className="text-xs font-semibold">Chamada Diária</p>
            </div>
            <span className="rounded-lg bg-[#10B981]/15 px-2 py-0.5 font-mono-tech text-[9px] text-[#34D399]">
              Sheets Sync
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            {[
              { student: '01. Aluno Exemplo A', status: 'P', tone: 'bg-[#10B981] text-[#051812]' },
              { student: '02. Aluno Exemplo B', status: 'P', tone: 'bg-[#10B981] text-[#051812]' },
              { student: '03. Aluno Exemplo C', status: 'F', tone: 'bg-[#A83244] text-white' },
              { student: '04. Aluno Exemplo D', status: 'TR', tone: 'bg-white/15 text-white/60' },
            ].map((item) => (
              <div
                key={item.student}
                className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5"
              >
                <span className="text-[10px] text-white/85">{item.student}</span>
                <span
                  className={`rounded-md px-2 py-0.5 font-mono-tech text-[9px] font-bold ${item.tone}`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'amigo-secreto') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#1C0C11] via-[#130C12] to-[#0B0A0D] p-4 sm:p-5 text-[#F5F2EB] select-none`}
      >
        <div className="pointer-events-none absolute top-4 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-[#A83244]/25 blur-3xl" />

        <div className="flex items-center justify-between text-[10px] text-white/55">
          <span className="inline-flex items-center gap-1.5 font-mono-tech">
            <Lock className="h-3 w-3 text-[#D4A373]" />
            Stateless Hash • Sigilo Total
          </span>
          <span className="font-mono-tech text-[#E88B9A]">Kuhn O(V·E)</span>
        </div>

        <div className="mt-4 flex flex-col items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full max-w-[265px] rounded-2xl border border-[#A83244]/40 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-4 text-center backdrop-blur-md"
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#A83244]/25 text-[#F2B5BE]">
              <Gift className="h-5 w-5" />
            </div>
            <p className="mt-2.5 text-xs font-semibold">Tela Anti-Curiosos</p>
            <p className="mt-1 font-mono-tech text-[9px] text-white/55">
              /#/revelar#bX9kQ2...e84f
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#D4A373] px-3 py-1 text-[10px] font-semibold text-[#14100C]">
              <Sparkles className="h-3 w-3" />
              Toque para revelar
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (variant === 'catalogo-calcados') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#191511] via-[#131110] to-[#0A0A0B] p-4 sm:p-5 text-[#F5F2EB] select-none`}
      >
        <div className="pointer-events-none absolute -bottom-10 right-2 h-36 w-36 rounded-full bg-[#E0B07B]/20 blur-3xl" />

        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[10px] text-[#E0B07B]">
            Drive CMS → Vitrine Live
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/20 px-2 py-0.5 text-[9px] font-medium text-[#34D399]">
            <ShoppingBag className="h-2.5 w-2.5" /> Sacola WhatsApp
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          {[
            { name: 'Tênis Runner', sizes: '35 • 36 • 38', price: 'R$ 149' },
            { name: 'Sandália Nude', sizes: '34 • 37 • 39', price: 'R$ 119' },
            { name: 'Mocassim Soft', sizes: '36 • 37 • 38', price: 'R$ 139' },
          ].map((shoe, idx) => (
            <div
              key={shoe.name}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
            >
              <div
                className="flex h-14 items-center justify-center rounded-lg border border-white/8 font-mono-tech text-[9px] text-white/50"
                style={{
                  background:
                    idx === 0
                      ? 'linear-gradient(135deg, rgba(212,163,115,0.22), rgba(255,255,255,0.02))'
                      : idx === 1
                        ? 'linear-gradient(135deg, rgba(168,50,68,0.22), rgba(255,255,255,0.02))'
                        : 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(255,255,255,0.02))',
                }}
              >
                IMG_{idx + 1}.JPG
              </div>
              <p className="mt-2 truncate text-[10px] font-semibold">{shoe.name}</p>
              <p className="font-mono-tech text-[8px] text-white/45">{shoe.sizes}</p>
              <p className="mt-1 font-mono-tech text-[10px] text-[#E0B07B]">{shoe.price}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // tokstok-mobile
  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0B1520] via-[#0D1117] to-[#090A0D] p-4 sm:p-5 text-[#F5F2EB] select-none`}
    >
      <div className="pointer-events-none absolute -top-10 -left-10 h-36 w-36 rounded-full bg-[#38BDF8]/20 blur-3xl" />

      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#7DD3FC]">
          <Package className="h-3.5 w-3.5" />
          React Native • Expo
        </span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono-tech text-[9px] text-white/70">
          REST API
        </span>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 p-3">
          <p className="font-mono-tech text-[9px] uppercase text-[#7DD3FC]">Movimentações</p>
          <p className="mt-1 text-lg font-bold">+142</p>
          <p className="text-[9px] text-white/60">Entrada • Saída • Ajuste</p>
        </div>
        <div className="rounded-xl border border-[#A83244]/35 bg-[#A83244]/15 p-3">
          <p className="font-mono-tech text-[9px] uppercase text-[#FDA4AF]">Estoque Crítico</p>
          <p className="mt-1 text-lg font-bold">04 itens</p>
          <p className="text-[9px] text-white/60">Alerta automático</p>
        </div>
        <div className="col-span-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px]">
          <span className="text-white/75">Cadeira Eames • SKU #409</span>
          <span className="font-mono-tech text-[#34D399]">+12 ENTRADA</span>
        </div>
      </div>
    </div>
  );
};
