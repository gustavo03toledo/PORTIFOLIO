import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  PiggyBank,
  Plus,
  RefreshCw,
  RotateCcw,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';

type TabId = 'dashboard' | 'cards' | 'couple';
type OwnerType = 'A' | 'B' | 'SPLIT';

interface DemoExpense {
  id: string;
  name: string;
  category: 'Fixas' | 'Variáveis' | 'Cartões' | 'Reserva';
  amount: number;
  paid: boolean;
  owner: OwnerType;
}

interface DemoCardExpense {
  id: string;
  desc: string;
  installment: string;
  amount: number;
  category: string;
}

const initialExpenses: DemoExpense[] = [
  { id: '1', name: 'Aluguel + Condomínio', category: 'Fixas', amount: 1850, paid: true, owner: 'SPLIT' },
  { id: '2', name: 'Energia + Internet Fibra', category: 'Fixas', amount: 310, paid: true, owner: 'A' },
  { id: '3', name: 'Supermercado do Mês', category: 'Variáveis', amount: 1120, paid: false, owner: 'SPLIT' },
  { id: '4', name: 'Fatura Cartão Principal', category: 'Cartões', amount: 980, paid: false, owner: 'A' },
  { id: '5', name: 'Academia + Streaming', category: 'Fixas', amount: 240, paid: true, owner: 'B' },
  { id: '6', name: 'Aporte Reserva de Emergência', category: 'Reserva', amount: 900, paid: true, owner: 'SPLIT' },
];

const initialCardItems: DemoCardExpense[] = [
  { id: 'c1', desc: 'Notebook Trabalho', installment: '4/10', amount: 420, category: 'Tech' },
  { id: 'c2', desc: 'Farmácia & Saúde', installment: '1/1', amount: 185, category: 'Saúde' },
  { id: 'c3', desc: 'Restaurante Fim de Semana', installment: '1/1', amount: 215, category: 'Lazer' },
];

const MONTHLY_INCOME = 7200;
const CARD_LIMIT = 4500;
const CLOSED_INVOICE_TOTAL = 980;

const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });

export const ControleFinanceiroDemo: React.FC = () => {
  const [tab, setTab] = useState<TabId>('dashboard');
  const [expenses, setExpenses] = useState<DemoExpense[]>(initialExpenses);
  const [cardItems, setCardItems] = useState<DemoCardExpense[]>(initialCardItems);
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState<DemoExpense['category']>('Variáveis');
  const [newCardDesc, setNewCardDesc] = useState('');
  const [newCardVal, setNewCardVal] = useState('');
  const [newCardParcels, setNewCardParcels] = useState('3');
  const [outboxPulse, setOutboxPulse] = useState('Sincronizado (Outbox vazia)');
  const [copiedWpp, setCopiedWpp] = useState(false);

  const triggerOutbox = (label: string) => {
    setOutboxPulse(`Sincronizando "${label}"...`);
    setTimeout(() => setOutboxPulse(`Sincronizado • Idempotente ✓`), 550);
  };

  // Real-time client-side calculation engine (mirrors calculations.js!)
  const summary = useMemo(() => {
    const totalPrevisto = expenses.reduce((acc, e) => acc + e.amount, 0);
    const totalPago = expenses.filter((e) => e.paid).reduce((acc, e) => acc + e.amount, 0);
    const faltaPagar = Math.max(0, totalPrevisto - totalPago);
    const caixaReal = MONTHLY_INCOME - totalPago;
    const saldoProjetado = MONTHLY_INCOME - totalPrevisto;
    const reservaTotal = expenses
      .filter((e) => e.category === 'Reserva')
      .reduce((acc, e) => acc + e.amount, 0);
    const taxaReserva = Math.round((reservaTotal / MONTHLY_INCOME) * 100);
    const pctQuitado = totalPrevisto > 0 ? Math.round((totalPago / totalPrevisto) * 100) : 100;
    return {
      totalPrevisto,
      totalPago,
      faltaPagar,
      caixaReal,
      saldoProjetado,
      reservaTotal,
      taxaReserva,
      pctQuitado,
    };
  }, [expenses]);

  const cardStats = useMemo(() => {
    const detailed = cardItems.reduce((acc, i) => acc + i.amount, 0);
    const diff = CLOSED_INVOICE_TOTAL - detailed;
    const usagePct = Math.min(100, Math.round((CLOSED_INVOICE_TOTAL / CARD_LIMIT) * 100));
    return { detailed, diff, usagePct };
  }, [cardItems]);

  const coupleSummary = useMemo(() => {
    let totalA = 0;
    let totalB = 0;
    for (const e of expenses) {
      if (e.owner === 'A') totalA += e.amount;
      else if (e.owner === 'B') totalB += e.amount;
      else {
        totalA += e.amount / 2;
        totalB += e.amount / 2;
      }
    }
    return { totalA, totalB };
  }, [expenses]);

  const togglePaid = (id: string) => {
    setExpenses((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        triggerOutbox(e.name);
        return { ...e, paid: !e.paid };
      }),
    );
  };

  const cycleOwner = (id: string) => {
    const order: OwnerType[] = ['SPLIT', 'A', 'B'];
    setExpenses((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        const next = order[(order.indexOf(e.owner) + 1) % order.length];
        triggerOutbox(`Divisão: ${e.name}`);
        return { ...e, owner: next };
      }),
    );
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(newAmount.replace(',', '.'));
    if (!newName.trim() || !val || val <= 0) return;
    const item: DemoExpense = {
      id: String(Date.now()),
      name: newName.trim(),
      category: newCategory,
      amount: val,
      paid: false,
      owner: 'SPLIT',
    };
    setExpenses((prev) => [item, ...prev]);
    triggerOutbox(`Novo item: ${item.name}`);
    setNewName('');
    setNewAmount('');
  };

  const handleAddCardExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(newCardVal.replace(',', '.'));
    if (!newCardDesc.trim() || !val || val <= 0) return;
    setCardItems((prev) => [
      {
        id: String(Date.now()),
        desc: newCardDesc.trim(),
        installment: `1/${newCardParcels}`,
        amount: val,
        category: 'Geral',
      },
      ...prev,
    ]);
    triggerOutbox(`Cartão: ${newCardDesc.trim()}`);
    setNewCardDesc('');
    setNewCardVal('');
  };

  const whatsappPreview = `Resumo Financeiro (Dez/2026 — Demo)\n• Pessoa A: ${brl(coupleSummary.totalA)}\n• Pessoa B: ${brl(coupleSummary.totalB)}\n• Quitados: ${summary.pctQuitado}% (${brl(summary.totalPago)} de ${brl(summary.totalPrevisto)})`;

  const copyWhatsApp = () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(whatsappPreview).catch(() => {});
    }
    setCopiedWpp(true);
    setTimeout(() => setCopiedWpp(false), 1800);
  };

  const handleReset = () => {
    setExpenses(initialExpenses);
    setCardItems(initialCardItems);
    setOutboxPulse('Dados fictícios restaurados ✓');
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] bg-gradient-to-r from-emerald-500/12 via-[var(--bg-surface-elevated)] to-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-[#051A12] shadow-md">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-bold sm:text-lg">
                Controle Financeiro
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-tech text-[10px] text-emerald-700 dark:text-emerald-400">
                <RefreshCw className="h-2.5 w-2.5" />
                {outboxPulse}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Clique em contas para quitar, lance despesas e veja os KPIs recalcularem em Optimistic UI
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1">
            {(
              [
                ['dashboard', 'Caixa & KPIs'],
                ['cards', 'Cartões'],
                ['couple', 'Casal'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  tab === key
                    ? 'bg-emerald-500 text-[#051A12]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Strip (Always visible so user sees instant recalculation!) */}
      <div className="grid grid-cols-2 gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4 lg:grid-cols-4 sm:px-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>Caixa Real</span>
            <Wallet className="h-3.5 w-3.5 text-sky-400" />
          </div>
          <p className="mt-1 font-display text-lg font-bold sm:text-xl">{brl(summary.caixaReal)}</p>
          <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            Receita: {brl(MONTHLY_INCOME)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>Saldo Projetado</span>
            <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <p
            className={`mt-1 font-display text-lg font-bold sm:text-xl ${
              summary.saldoProjetado >= 0
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {brl(summary.saldoProjetado)}
          </p>
          <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            Falta pagar: {brl(summary.faltaPagar)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>Execução do Mês</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
          </div>
          <p className="mt-1 font-display text-lg font-bold sm:text-xl">{summary.pctQuitado}%</p>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${summary.pctQuitado}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>Taxa de Reserva</span>
            <PiggyBank className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
          </div>
          <p className="mt-1 font-display text-lg font-bold text-[var(--accent-gold)] sm:text-xl">
            {summary.taxaReserva}% {summary.taxaReserva >= 10 ? '✓' : '!'}
          </p>
          <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            Meta ≥ 10% ({brl(summary.reservaTotal)})
          </p>
        </div>
      </div>

      {/* TAB 1: DASHBOARD / EXECUÇÃO */}
      {tab === 'dashboard' && (
        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="font-display text-sm font-bold">
              Contas do Mês (toque para dar baixa instantânea)
            </h4>
            <div className="mt-3 space-y-2">
              {expenses.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => togglePaid(item.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                    item.paid
                      ? 'border-emerald-500/30 bg-emerald-500/8'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                        item.paid
                          ? 'border-emerald-500 bg-emerald-500 text-[#051A12]'
                          : 'border-[var(--border-strong)]'
                      }`}
                    >
                      {item.paid && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`truncate text-sm font-semibold ${
                          item.paid ? 'line-through opacity-75' : ''
                        }`}
                      >
                        {item.name}
                      </p>
                      <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        {item.category} • {item.paid ? 'PAGO' : 'PENDENTE'}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono-tech text-xs font-bold sm:text-sm">
                    {brl(item.amount)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Transaction Add */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleAddExpense}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5"
            >
              <h4 className="flex items-center gap-2 font-display text-sm font-bold">
                <Plus className="h-4 w-4 text-emerald-400" />
                Lançamento Rápido (Optimistic UI)
              </h4>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Adicione uma conta fictícia para testar o recálculo instantâneo do fluxo.
              </p>

              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex: Curso, Oficina, Supermercado..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-emerald-400 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="Valor (R$)"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-emerald-400 focus:outline-none"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as DemoExpense['category'])}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-emerald-400 focus:outline-none"
                  >
                    <option value="Fixas">Fixas</option>
                    <option value="Variáveis">Variáveis</option>
                    <option value="Cartões">Cartões</option>
                    <option value="Reserva">Reserva</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-[#051A12] transition-transform hover:scale-[1.01] cursor-pointer"
                >
                  Adicionar ao Mês
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: HYBRID CREDIT CARDS */}
      {tab === 'cards' && (
        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-[#131826] to-[#0B0D14] p-5 text-[#F5F2EB]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-display text-sm font-bold">
                  <CreditCard className="h-4 w-4 text-[#D4A373]" />
                  Cartão Principal (Híbrido)
                </span>
                <span className="font-mono-tech text-xs text-emerald-300">
                  {cardStats.usagePct}% do limite
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono-tech text-[10px] text-white/55">Fatura Fechada</p>
                  <p className="font-display text-xl font-bold">{brl(CLOSED_INVOICE_TOTAL)}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] text-white/55">Itens Detalhados</p>
                  <p className="font-display text-xl font-bold text-sky-300">
                    {brl(cardStats.detailed)}
                  </p>
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#D4A373] to-emerald-400"
                  style={{ width: `${cardStats.usagePct}%` }}
                />
              </div>

              {cardStats.diff !== 0 && (
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    Diferença não detalhada detectada automaticamente:{' '}
                    <strong>{brl(Math.abs(cardStats.diff))}</strong>
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              {cardItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold">{item.desc}</p>
                    <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      Parcela {item.installment} • {item.category}
                    </p>
                  </div>
                  <span className="font-mono-tech text-xs font-bold">{brl(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleAddCardExpense}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5"
            >
              <h4 className="font-display text-sm font-bold">Detalhar Compra Parcelada</h4>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Lance um item parcelado e veja a diferença da fatura atualizar ao vivo.
              </p>
              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  value={newCardDesc}
                  onChange={(e) => setNewCardDesc(e.target.value)}
                  placeholder="Descrição da compra"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={newCardVal}
                    onChange={(e) => setNewCardVal(e.target.value)}
                    placeholder="Valor parcela (R$)"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                  />
                  <select
                    value={newCardParcels}
                    onChange={(e) => setNewCardParcels(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                  >
                    <option value="1">1x (À vista)</option>
                    <option value="3">3x parcelado</option>
                    <option value="6">6x parcelado</option>
                    <option value="12">12x parcelado</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[var(--accent-gold)] py-2.5 text-xs font-bold text-[#111] cursor-pointer"
                >
                  Lançar na Fatura
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: COUPLE SPLIT */}
      {tab === 'couple' && (
        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="flex items-center gap-2 font-display text-sm font-bold">
              <Users className="h-4 w-4 text-emerald-400" />
              Toque em qualquer item para alternar (50/50 • Pessoa A • Pessoa B)
            </h4>
            <div className="mt-3 space-y-2">
              {expenses.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => cycleOwner(item.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-left hover:border-[var(--accent-gold)] cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{item.name}</p>
                    <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      {brl(item.amount)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 font-mono-tech text-[10px] font-bold ${
                      item.owner === 'SPLIT'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                        : item.owner === 'A'
                          ? 'bg-sky-500/15 text-sky-700 dark:text-sky-400'
                          : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                    }`}
                  >
                    {item.owner === 'SPLIT' ? '50 / 50' : item.owner === 'A' ? 'Pessoa A' : 'Pessoa B'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4">
                <p className="font-mono-tech text-[10px] uppercase text-sky-700 dark:text-sky-300">Pessoa A</p>
                <p className="mt-1 font-display text-xl font-bold">{brl(coupleSummary.totalA)}</p>
              </div>
              <div className="rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] p-4">
                <p className="font-mono-tech text-[10px] uppercase text-[var(--accent-gold)]">
                  Pessoa B
                </p>
                <p className="mt-1 font-display text-xl font-bold">{brl(coupleSummary.totalB)}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                Prévia pronta para WhatsApp
              </p>
              <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-mono-tech text-[11px] leading-relaxed text-[var(--text-secondary)]">
                {whatsappPreview}
              </pre>
              <button
                type="button"
                onClick={copyWhatsApp}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-[#051A12] cursor-pointer"
              >
                {copiedWpp ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedWpp ? 'Resumo copiado!' : 'Copiar Resumo WhatsApp'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
