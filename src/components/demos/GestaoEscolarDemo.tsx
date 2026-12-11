import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Printer,
  RotateCcw,
  School,
  Table2,
} from 'lucide-react';

type ModuleTab = 'bolsa' | 'declaracoes' | 'piloto';
type DeclType = 'matricula' | 'frequencia' | 'transferencia' | 'conclusao';

interface DemoStudentBF {
  id: string;
  name: string;
  ra: string;
  nis: string;
  stage: 'Infantil (≥60%)' | 'Fundamental (≥75%)';
  minPct: number;
  turma: string;
  periodo: 'Manhã (07:00 às 11:40)' | 'Tarde (13:00 às 17:40)';
  presencas: number;
  diasLetivos: number;
  status: 'Pendente' | 'Conferido' | 'Movimentado (TR)';
  obs: string[];
}

const initialStudents: DemoStudentBF[] = [
  {
    id: 'bf-1',
    name: 'ALUNO EXEMPLO 01',
    ra: '00011223344-5',
    nis: '160.48291.33-0',
    stage: 'Fundamental (≥75%)',
    minPct: 75,
    turma: '3º ANO A',
    periodo: 'Manhã (07:00 às 11:40)',
    presencas: 38,
    diasLetivos: 40,
    status: 'Pendente',
    obs: ['P+UE', 'TEG'],
  },
  {
    id: 'bf-2',
    name: 'ALUNO EXEMPLO 02',
    ra: '00022334455-1',
    nis: '160.99412.11-8',
    stage: 'Fundamental (≥75%)',
    minPct: 75,
    turma: '4º ANO B',
    periodo: 'Tarde (13:00 às 17:40)',
    presencas: 26,
    diasLetivos: 40,
    status: 'Pendente',
    obs: ['P'],
  },
  {
    id: 'bf-3',
    name: 'ALUNO EXEMPLO 03',
    ra: '00033445566-9',
    nis: '160.77301.84-2',
    stage: 'Infantil (≥60%)',
    minPct: 60,
    turma: 'PRÉ II A',
    periodo: 'Manhã (07:00 às 11:40)',
    presencas: 27,
    diasLetivos: 40,
    status: 'Conferido',
    obs: ['P+UE', '@'],
  },
  {
    id: 'bf-4',
    name: 'ALUNO EXEMPLO 04',
    ra: '00044556677-3',
    nis: '160.55120.49-6',
    stage: 'Infantil (≥60%)',
    minPct: 60,
    turma: 'PRÉ I B',
    periodo: 'Tarde (13:00 às 17:40)',
    presencas: 20,
    diasLetivos: 40,
    status: 'Pendente',
    obs: ['NÃO'],
  },
];

export const GestaoEscolarDemo: React.FC = () => {
  const [tab, setTab] = useState<ModuleTab>('bolsa');
  const [students, setStudents] = useState<DemoStudentBF[]>(initialStudents);
  const [selectedId, setSelectedId] = useState<string>(initialStudents[0].id);
  const [declType, setDeclType] = useState<DeclType>('frequencia');
  const [statusMsg, setStatusMsg] = useState(
    'Ambiente de demonstração isolado — dados 100% fictícios (zero conexão com planilhas escolares).',
  );

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedId) ?? students[0],
    [students, selectedId],
  );

  const stats = useMemo(() => {
    const pendentes = students.filter((s) => s.status === 'Pendente').length;
    const conferidos = students.filter((s) => s.status === 'Conferido').length;
    const abaixoLimite = students.filter(
      (s) => Math.round((s.presencas / s.diasLetivos) * 100) < s.minPct,
    ).length;
    return { pendentes, conferidos, abaixoLimite };
  }, [students]);

  const markStatus = (id: string, status: DemoStudentBF['status']) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    const st = students.find((s) => s.id === id);
    if (st) {
      setStatusMsg(
        `Vínculo por NIS (${st.nis}) memorizado e status atualizado para "${status}" (simulado).`,
      );
    }
  };

  const toggleObsTag = (id: string, tag: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const exists = s.obs.includes(tag);
        return { ...s, obs: exists ? s.obs.filter((t) => t !== tag) : [...s.obs, tag] };
      }),
    );
    setStatusMsg(`Marcador acumulativo "${tag}" atualizado na Lista Piloto simulada.`);
  };

  const handleReset = () => {
    setStudents(initialStudents);
    setSelectedId(initialStudents[0].id);
    setStatusMsg('Dados fictícios restaurados ao estado inicial.');
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] bg-gradient-to-r from-[#D4A373]/15 via-[var(--bg-surface-elevated)] to-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-gold)] text-[#111] shadow-md">
            <School className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold sm:text-lg">
              Gestão Escolar &amp; Bolsa Família
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Teste a conferência Bolsa Família, emissão de declarações A4 e Lista Piloto SED × Drive
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1">
            {(
              [
                ['bolsa', 'Bolsa Família'],
                ['declaracoes', 'Declarações A4'],
                ['piloto', 'Lista Piloto'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  tab === key
                    ? 'bg-[var(--accent-gold)] text-[#111]'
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
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-gold)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live Status Bar */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--accent-gold-soft)] px-4 py-2 text-xs text-[var(--accent-gold)] sm:px-5">
        {statusMsg}
      </div>

      {/* TAB 1: BOLSA FAMÍLIA SPLIT-VIEW */}
      {tab === 'bolsa' && (
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-display text-2xl font-bold text-[var(--accent-gold)]">
                {stats.pendentes}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">Fila de Pendências</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.abaixoLimite}</p>
              <p className="text-[11px] text-[var(--text-muted)]">Abaixo do Limite</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.conferidos}</p>
              <p className="text-[11px] text-[var(--text-muted)]">Conferidos</p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            {students.map((st) => {
              const pct = Math.round((st.presencas / st.diasLetivos) * 100);
              const below = pct < st.minPct;
              return (
                <div
                  key={st.id}
                  className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                    below
                      ? 'border-amber-400/40 bg-amber-500/8'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold">{st.name}</span>
                      <span className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono-tech text-[10px]">
                        {st.turma}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        {st.stage}
                      </span>
                    </div>
                    <p className="mt-1 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                      NIS: {st.nis} • R.A.: {st.ra}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-bold ${
                          below
                            ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                            : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {below && <AlertTriangle className="h-3 w-3" />}
                        {pct}% ({st.presencas}/{st.diasLetivos} dias)
                      </span>
                      <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        Status: <strong>{st.status}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => markStatus(st.id, 'Conferido')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-[#051A12] cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Aprovar Ciclo
                    </button>
                    <button
                      type="button"
                      onClick={() => markStatus(st.id, 'Movimentado (TR)')}
                      className="rounded-xl border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Transferência (TR)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: DECLARAÇÕES A4 LIVE PREVIEW */}
      {tab === 'declaracoes' && (
        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <label className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                1. Selecionar Aluno (Fictício)
              </label>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs focus:border-[var(--accent-gold)] focus:outline-none"
              >
                {students.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} — {st.turma}
                  </option>
                ))}
              </select>

              <label className="mt-4 block font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                2. Modelo Oficial A4
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(
                  [
                    ['frequencia', 'Frequência (CRAS)'],
                    ['matricula', 'Matrícula'],
                    ['transferencia', 'Transferência'],
                    ['conclusao', 'Conclusão'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDeclType(key)}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      declType === key
                        ? 'bg-[var(--accent-gold)] text-[#111]'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                <Printer className="h-4 w-4 text-[var(--accent-gold)]" />
                Impressão A4 em 1 clique
              </div>
              <p className="mt-1.5 leading-relaxed">
                No sistema real, o documento preenche automaticamente R.A., turma e tabela de faltas
                mês a mês a partir dos diários do Drive, suportando inclusive emissão em lote para a
                turma inteira.
              </p>
            </div>
          </div>

          {/* Simulated A4 Paper Document */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-stone-300 bg-[#FAF9F6] p-5 text-stone-900 shadow-inner sm:p-7">
              <div className="border-b-2 border-stone-800 pb-3 text-center">
                <p className="font-mono-tech text-[9px] uppercase tracking-widest text-stone-500">
                  Prefeitura Municipal (Modelo Demonstrativo) • Secretaria de Educação
                </p>
                <h4 className="mt-1 font-display text-sm font-bold uppercase tracking-wide">
                  E.M. Escola Modelo — Papel Timbrado A4
                </h4>
              </div>

              <p className="mt-5 text-center font-display text-xs font-bold uppercase tracking-widest text-stone-800">
                {declType === 'matricula' && 'Declaração de Matrícula'}
                {declType === 'frequencia' && 'Declaração de Frequência Escolar (CRAS / Bolsa Família)'}
                {declType === 'transferencia' && 'Solicitação de Transferência Escolar'}
                {declType === 'conclusao' && 'Declaração de Conclusão de Ano Letivo'}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-stone-700">
                Declaramos para os devidos fins que o(a) estudante{' '}
                <strong>{selectedStudent.name}</strong>, R.A. nº{' '}
                <strong>{selectedStudent.ra}</strong>, encontra-se regularmente matriculado(a) na
                turma <strong>{selectedStudent.turma}</strong>, no período da{' '}
                <strong>{selectedStudent.periodo}</strong>.
              </p>

              {declType === 'frequencia' && (
                <div className="mt-4 overflow-hidden rounded-lg border border-stone-300">
                  <div className="grid grid-cols-4 bg-stone-200 px-3 py-1.5 text-[10px] font-bold">
                    <span>Mês</span>
                    <span>Letivos</span>
                    <span>Presenças</span>
                    <span>% Freq.</span>
                  </div>
                  {[
                    { m: 'Outubro', l: 20, p: Math.round(selectedStudent.presencas / 2) },
                    { m: 'Novembro', l: 20, p: Math.floor(selectedStudent.presencas / 2) },
                  ].map((r) => {
                    const pct = Math.round((r.p / r.l) * 100);
                    const low = pct < selectedStudent.minPct;
                    return (
                      <div
                        key={r.m}
                        className={`grid grid-cols-4 border-t border-stone-200 px-3 py-1.5 font-mono-tech text-[10px] ${
                          low ? 'bg-amber-200/70 font-bold text-amber-950' : ''
                        }`}
                      >
                        <span>{r.m}</span>
                        <span>{r.l}</span>
                        <span>{r.p}</span>
                        <span>{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {declType === 'transferencia' && (
                <p className="mt-3 rounded-lg bg-stone-200/70 p-2.5 text-[11px] text-stone-700">
                  Prazo regimental de entrega do histórico escolar: <strong>40 dias</strong> a contar
                  desta data.
                </p>
              )}

              <div className="mt-6 flex items-end justify-between border-t border-stone-300 pt-3 text-[10px] text-stone-500">
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  Prévia dinâmica A4
                </span>
                <span>Cotia/SP • 2026</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LISTA PILOTO SED x DRIVE */}
      {tab === 'piloto' && (
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Table2 className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>Marcadores Acumulativos (OBS) &amp; Cruzamento SED × Drive</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-tech text-[10px] text-emerald-400">
              <ClipboardCheck className="h-3 w-3" />
              Toque nos marcadores para testar
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {students.map((st) => (
              <div
                key={st.id}
                className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-bold">
                    {st.name} <span className="font-mono-tech text-xs text-[var(--accent-gold)]">• {st.turma}</span>
                  </p>
                  <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    R.A. {st.ra} • Status SED: Ativo
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['P+UE', 'TEG', '@', 'TRANSPORTE'].map((tag) => {
                    const active = st.obs.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleObsTag(st.id, tag)}
                        className={`rounded-lg px-2.5 py-1 font-mono-tech text-[10px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-gold)] text-[#111]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
