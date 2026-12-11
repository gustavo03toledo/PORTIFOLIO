import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CalendarRange,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  CreditCard,
  MessageSquare,
  Pencil,
  PiggyBank,
  Plus,
  RefreshCw,
  RotateCcw,
  TrendingUp,
  Users,
  Wallet,
  WifiOff,
  X,
} from 'lucide-react';
import { ComicBubble } from './ComicBubble';

type TabId = 'dashboard' | 'annual' | 'cards' | 'couple';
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
  const [showTips, setShowTips] = useState(true);
  const [expenses, setExpenses] = useState<DemoExpense[]>(initialExpenses);
  const [cardItems, setCardItems] = useState<DemoCardExpense[]>(initialCardItems);
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState<DemoExpense['category']>('Variáveis');
  const [newCardDesc, setNewCardDesc] = useState('');
  const [newCardVal, setNewCardVal] = useState('');
  const [newCardParcels, setNewCardParcels] = useState('3');
  const [outboxPulse, setOutboxPulse] = useState('Sincronizado ✓');
  const [failedOutboxJob, setFailedOutboxJob] = useState<string | null>(null);
  const [copiedWpp, setCopiedWpp] = useState(false);

  // Scope Decision Modal (mirrors ScopeDecisionModal.jsx!)
  const [editingItem, setEditingItem] = useState<DemoExpense | null>(null);
  const [editValue, setEditValue] = useState('');
  const [futureMultiplier, setFutureMultiplier] = useState<Record<string, number>>({});
  const [expandedMonth, setExpandedMonth] = useState<string>('Dez/26');

  const triggerOutbox = (label: string) => {
    setOutboxPulse(`Sincronizando "${label}"...`);
    setTimeout(() => setOutboxPulse('Sincronizado • Idempotente ✓'), 480);
  };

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

  const annualRows = useMemo(() => {
    const baseFuture = expenses.reduce(
      (acc, e) => acc + (futureMultiplier[e.id] ?? e.amount),
      0,
    );
    return [
      { month: 'Out/26', income: 7000, expense: 5350, status: 'Fechado' },
      { month: 'Nov/26', income: 7200, expense: 5490, status: 'Fechado' },
      { month: 'Dez/26', income: MONTHLY_INCOME, expense: summary.totalPrevisto, status: 'Atual' },
      { month: 'Jan/27', income: MONTHLY_INCOME, expense: baseFuture, status: 'Projetado' },
      { month: 'Fev/27', income: MONTHLY_INCOME, expense: baseFuture, status: 'Projetado' },
    ];
  }, [expenses, futureMultiplier, summary.totalPrevisto]);

  const togglePaid = (id: string) => {
    setExpenses((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        triggerOutbox(e.name);
        return { ...e, paid: !e.paid };
      }),
    );
  };

  const applyScopeEdit = (scope: 'single' | 'future') => {
    if (!editingItem) return;
    const val = Number(editValue.replace(',', '.'));
    if (!val || val <= 0) return;

    setExpenses((prev) =>
      prev.map((e) => (e.id === editingItem.id ? { ...e, amount: val } : e)),
    );
    if (scope === 'future') {
      setFutureMultiplier((prev) => ({ ...prev, [editingItem.id]: val }));
      triggerOutbox(`${editingItem.name} (Dez/26 + futuros)`);
    } else {
      triggerOutbox(`${editingItem.name} (só Dez/26)`);
    }
    setEditingItem(null);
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
    triggerOutbox(`Novo: ${item.name}`);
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

  const simulateOutboxFail = () => {
    setFailedOutboxJob('Baixa "Supermercado do Mês" (LOCK_TIMEOUT simulado)');
    setOutboxPulse('1 pendente na Outbox');
  };

  const retryOutbox = () => {
    setFailedOutboxJob(null);
    triggerOutbox('Reenvio idempotente (requestId preservado)');
  };

  const whatsappPreview = `Resumo Financeiro (Dez/26)\n• Pessoa A: ${brl(coupleSummary.totalA)}\n• Pessoa B: ${brl(coupleSummary.totalB)}\n• Quitados: ${summary.pctQuitado}% (${brl(summary.totalPago)} / ${brl(summary.totalPrevisto)})`;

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
    setFutureMultiplier({});
    setFailedOutboxJob(null);
    setEditingItem(null);
    setOutboxPulse('Sincronizado ✓');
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
              <h3 className="font-display text-base font-bold sm:text-lg">Controle Financeiro</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-tech text-[10px] text-emerald-700 dark:text-emerald-400">
                <RefreshCw className="h-2.5 w-2.5" />
                {outboxPulse}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Quite contas, edite valores com escopo mensal/futuro e explore cartões e divisão casal
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1">
            {(
              [
                ['dashboard', 'Caixa'],
                ['annual', 'Anual'],
                ['cards', 'Cartões'],
                ['couple', 'Casal'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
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
            onClick={() => setShowTips((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-medium cursor-pointer ${
              showTips
                ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Dicas</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Resetar"
            className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 text-[var(--text-secondary)] hover:text-[var(--accent-gold)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Simulated Outbox Recovery Banner (real SyncOutboxBanner.jsx feature!) */}
      {failedOutboxJob && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-500/30 bg-rose-500/12 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300 sm:px-6">
          <div className="flex items-center gap-2 font-medium">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>Fila Outbox: {failedOutboxJob}</span>
          </div>
          <button
            type="button"
            onClick={retryOutbox}
            className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" />
            Reenviar sem duplicar
          </button>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4 lg:grid-cols-4 sm:px-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>Caixa Real</span>
            <Wallet className="h-3.5 w-3.5 text-sky-500" />
          </div>
          <p className="mt-1 font-display text-lg font-bold sm:text-xl">{brl(summary.caixaReal)}</p>
          <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            Receita: {brl(MONTHLY_INCOME)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>Saldo Projetado</span>
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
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
            <span>Execução</span>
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
            <span>Reserva</span>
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

      {/* Scope Decision Modal (when editing value) */}
      {editingItem && (
        <div className="border-b border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] p-4 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-xs font-bold sm:text-sm">
              Editar &ldquo;{editingItem.name}&rdquo; — Onde aplicar o novo valor?
            </p>
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="number"
              min="1"
              step="0.01"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs sm:w-36"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyScopeEdit('single')}
                className="rounded-xl bg-[var(--text-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--bg-canvas)] cursor-pointer"
              >
                Só Dez/26
              </button>
              <button
                type="button"
                onClick={() => applyScopeEdit('future')}
                className="rounded-xl bg-[var(--accent-gold)] px-3.5 py-2 text-xs font-bold text-[#111] cursor-pointer"
              >
                Dez/26 + Próximos meses
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: CAIXA */}
      {tab === 'dashboard' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4 flex flex-wrap gap-3">
              <ComicBubble
                tail="top-left"
                text="Clique no lápis para testar o modal de recorrência (só este mês ou próximos) e teste a fila Outbox abaixo!"
              />
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-bold">Contas do Mês</h4>
                <button
                  type="button"
                  onClick={simulateOutboxFail}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text-secondary)] hover:border-rose-400 hover:text-rose-500 cursor-pointer"
                >
                  <WifiOff className="h-3 w-3" />
                  Simular queda de rede
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl border p-3 transition-all ${
                      item.paid
                        ? 'border-emerald-500/30 bg-emerald-500/8'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => togglePaid(item.id)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                    >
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
                    </button>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono-tech text-xs font-bold sm:text-sm">
                        {brl(item.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingItem(item);
                          setEditValue(String(item.amount));
                        }}
                        title="Editar valor com escolha de escopo"
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleAddExpense}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5"
              >
                <h4 className="flex items-center gap-2 font-display text-sm font-bold">
                  <Plus className="h-4 w-4 text-emerald-500" />
                  Novo Lançamento
                </h4>
                <div className="mt-3 space-y-3">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ex: Curso, Farmácia, Mercado..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="number"
                      min="1"
                      step="0.01"
                      value={newAmount}
                      onChange={(e) => setNewAmount(e.target.value)}
                      placeholder="Valor (R$)"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                    />
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as DemoExpense['category'])}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                    >
                      <option value="Fixas">Fixas</option>
                      <option value="Variáveis">Variáveis</option>
                      <option value="Cartões">Cartões</option>
                      <option value="Reserva">Reserva</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-[#051A12] cursor-pointer"
                  >
                    Adicionar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VISÃO ANUAL ACORDEÃO */}
      {tab === 'annual' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="Alterações com escopo 'próximos meses' propagam automaticamente para Jan/27 e Fev/27 nesta visão anual."
              />
            </div>
          )}

          <div className="space-y-2.5">
            {annualRows.map((row) => {
              const balance = row.income - row.expense;
              const open = expandedMonth === row.month;
              const revBar = Math.min(100, Math.round((row.income / 8000) * 100));
              const expBar = Math.min(100, Math.round((row.expense / 8000) * 100));
              return (
                <div
                  key={row.month}
                  className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedMonth(open ? '' : row.month)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <CalendarRange className="h-4 w-4 text-[var(--accent-gold)]" />
                      <span className="font-display text-sm font-bold">{row.month}</span>
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
                        {row.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono-tech text-xs font-bold ${
                          balance >= 0
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {balance >= 0 ? '+' : ''}
                        {brl(balance)}
                      </span>
                      {open ? (
                        <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
                      )}
                    </div>
                  </button>

                  {open && (
                    <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-xs">
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between">
                            <span className="text-[var(--text-secondary)]">Receitas</span>
                            <span className="font-mono-tech font-semibold text-emerald-600 dark:text-emerald-400">
                              {brl(row.income)}
                            </span>
                          </div>
                          <div className="mt-1 h-2 w-full rounded-full bg-[var(--bg-canvas)]">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{ width: `${revBar}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between">
                            <span className="text-[var(--text-secondary)]">Despesas</span>
                            <span className="font-mono-tech font-semibold text-[var(--accent-gold)]">
                              {brl(row.expense)}
                            </span>
                          </div>
                          <div className="mt-1 h-2 w-full rounded-full bg-[var(--bg-canvas)]">
                            <div
                              className="h-full rounded-full bg-[var(--accent-gold)]"
                              style={{ width: `${expBar}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CARTÕES */}
      {tab === 'cards' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="O modo híbrido compara a fatura fechada com os gastos detalhados e alerta na hora se faltar lançar algo."
              />
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-[#131826] to-[#0B0D14] p-5 text-[#F5F2EB]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-display text-sm font-bold">
                    <CreditCard className="h-4 w-4 text-[#D4A373]" />
                    Cartão Principal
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
                      Diferença não detalhada: <strong>{brl(Math.abs(cardStats.diff))}</strong>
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
                <h4 className="font-display text-sm font-bold">Lançar Compra Parcelada</h4>
                <div className="mt-3 space-y-3">
                  <input
                    type="text"
                    value={newCardDesc}
                    onChange={(e) => setNewCardDesc(e.target.value)}
                    placeholder="Descrição"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="number"
                      min="1"
                      step="0.01"
                      value={newCardVal}
                      onChange={(e) => setNewCardVal(e.target.value)}
                      placeholder="Parcela (R$)"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                    />
                    <select
                      value={newCardParcels}
                      onChange={(e) => setNewCardParcels(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs focus:border-emerald-400 focus:outline-none"
                    >
                      <option value="1">1x</option>
                      <option value="3">3x</option>
                      <option value="6">6x</option>
                      <option value="12">12x</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[var(--accent-gold)] py-2.5 text-xs font-bold text-[#111] cursor-pointer"
                  >
                    Adicionar à Fatura
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CASAL */}
      {tab === 'couple' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="No sistema real, o casal divide as contas em 1 toque e envia o fechamento do mês pronto no WhatsApp."
              />
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold">
                <Users className="h-4 w-4 text-emerald-500" />
                Toque para alternar (50/50 • Pessoa A • Pessoa B)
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
                      {item.owner === 'SPLIT'
                        ? '50 / 50'
                        : item.owner === 'A'
                          ? 'Pessoa A'
                          : 'Pessoa B'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4">
                  <p className="font-mono-tech text-[10px] uppercase text-sky-700 dark:text-sky-300">
                    Pessoa A
                  </p>
                  <p className="mt-1 font-display text-xl font-bold">
                    {brl(coupleSummary.totalA)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] p-4">
                  <p className="font-mono-tech text-[10px] uppercase text-[var(--accent-gold)]">
                    Pessoa B
                  </p>
                  <p className="mt-1 font-display text-xl font-bold">
                    {brl(coupleSummary.totalB)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                  Resumo WhatsApp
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
                  {copiedWpp ? 'Copiado!' : 'Copiar Resumo'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
