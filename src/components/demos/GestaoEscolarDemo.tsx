import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  FileUp,
  MessageSquare,
  Minus,
  Plus,
  Printer,
  RotateCcw,
  School,
  Table2,
} from 'lucide-react';
import { ComicBubble } from './ComicBubble';

type ModuleTab = 'bolsa' | 'declaracoes' | 'piloto' | 'qe';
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
    presencas: 28,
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
    presencas: 21,
    diasLetivos: 40,
    status: 'Pendente',
    obs: ['NÃO'],
  },
];

export const GestaoEscolarDemo: React.FC = () => {
  const [tab, setTab] = useState<ModuleTab>('bolsa');
  const [showTips, setShowTips] = useState(true);
  const [students, setStudents] = useState<DemoStudentBF[]>(initialStudents);
  const [pdfImported, setPdfImported] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(initialStudents[0].id);
  const [declType, setDeclType] = useState<DeclType>('frequencia');
  const [batchMode, setBatchMode] = useState(false);
  const [statusMsg, setStatusMsg] = useState(
    'Ajuste presenças (+/-), simule leitura de PDF ou teste a emissão A4 ao vivo.',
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

  const qeSummary = useMemo(() => {
    const infantil = students.filter((s) => s.stage.startsWith('Infantil'));
    const fund = students.filter((s) => s.stage.startsWith('Fundamental'));
    const mov = students.filter((s) => s.status === 'Movimentado (TR)').length;
    return {
      total: students.length,
      ativos: students.length - mov,
      mov,
      infantil: infantil.length,
      fundamental: fund.length,
      manha: students.filter((s) => s.periodo.startsWith('Manhã')).length,
      tarde: students.filter((s) => s.periodo.startsWith('Tarde')).length,
    };
  }, [students]);

  const adjustPresence = (id: string, delta: number) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = Math.max(0, Math.min(s.diasLetivos, s.presencas + delta));
        return { ...s, presencas: next };
      }),
    );
  };

  const simulatePdfImport = () => {
    if (pdfImported) return;
    setPdfImported(true);
    const extra: DemoStudentBF[] = [
      {
        id: 'bf-5',
        name: 'ALUNO PDF EXTRA 05',
        ra: '00055667788-2',
        nis: '160.31820.99-4',
        stage: 'Fundamental (≥75%)',
        minPct: 75,
        turma: '2º ANO A',
        periodo: 'Manhã (07:00 às 11:40)',
        presencas: 34,
        diasLetivos: 40,
        status: 'Pendente',
        obs: ['P+UE'],
      },
    ];
    setStudents((prev) => [...extra, ...prev]);
    setStatusMsg(
      'PDF.js (Simulado): 1 novo registro extraído do PDF oficial no navegador e adicionado à fila.',
    );
  };

  const markStatus = (id: string, status: DemoStudentBF['status']) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    const st = students.find((s) => s.id === id);
    if (st) {
      setStatusMsg(`Vínculo NIS ${st.nis} memorizado • status atualizado para "${status}".`);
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
    setStatusMsg(`Marcador acumulativo "${tag}" atualizado na Lista Piloto.`);
  };

  const handleReset = () => {
    setStudents(initialStudents);
    setPdfImported(false);
    setSelectedId(initialStudents[0].id);
    setBatchMode(false);
    setStatusMsg('Demonstração restaurada ao estado inicial.');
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
              Conferência bimestral, declarações A4, Lista Piloto e Quadro Escolar
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1">
            {(
              [
                ['bolsa', 'Bolsa Família'],
                ['declaracoes', 'Declarações A4'],
                ['piloto', 'Lista Piloto'],
                ['qe', 'Quadro (QE)'],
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

      {/* Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--accent-gold-soft)] px-4 py-2 text-xs text-[var(--accent-gold)] sm:px-5">
        <span>{statusMsg}</span>
        {tab === 'bolsa' && !pdfImported && (
          <button
            type="button"
            onClick={simulatePdfImport}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-gold)] px-2.5 py-1 text-[11px] font-bold text-[#111] cursor-pointer"
          >
            <FileUp className="h-3.5 w-3.5" />
            Simular PDF (PDF.js)
          </button>
        )}
      </div>

      {/* TAB 1: BOLSA FAMÍLIA */}
      {tab === 'bolsa' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="O sistema lê o PDF oficial no navegador e separa Infantil (≥60%) de Fundamental (≥75%). Teste alterar as presenças (+/-)!"
              />
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-display text-2xl font-bold text-[var(--accent-gold)]">
                {stats.pendentes}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">Pendentes</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400">
                {stats.abaixoLimite}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">Abaixo do Limite</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {stats.conferidos}
              </p>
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
                      ? 'border-amber-500/40 bg-amber-500/10'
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

                    {/* Inline Presence Stepper */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                      <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => adjustPresence(st.id, -2)}
                          className="rounded-full p-1 hover:bg-[var(--bg-canvas)] cursor-pointer"
                          aria-label="Diminuir presenças"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span
                          className={`px-1.5 font-mono-tech text-[11px] font-bold ${
                            below
                              ? 'text-amber-800 dark:text-amber-300'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {below && <AlertTriangle className="mr-1 inline h-3 w-3" />}
                          {pct}% ({st.presencas}/{st.diasLetivos})
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustPresence(st.id, 2)}
                          className="rounded-full p-1 hover:bg-[var(--bg-canvas)] cursor-pointer"
                          aria-label="Aumentar presenças"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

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
                      Aprovar
                    </button>
                    <button
                      type="button"
                      onClick={() => markStatus(st.id, 'Movimentado (TR)')}
                      className="rounded-xl border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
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

      {/* TAB 2: DECLARAÇÕES A4 */}
      {tab === 'declaracoes' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="As declarações puxam o R.A. direto da Lista Piloto e podem ser geradas uma a uma ou em lote para a turma toda."
              />
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <label className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                  Aluno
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
                  Tipo de Documento
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      ['frequencia', 'Frequência'],
                      ['matricula', 'Matrícula'],
                      ['transferencia', 'Transferência'],
                      ['conclusao', 'Conclusão'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setDeclType(key);
                        setBatchMode(false);
                      }}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer ${
                        declType === key && !batchMode
                          ? 'bg-[var(--accent-gold)] text-[#111]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDeclType('conclusao');
                    setBatchMode((b) => !b);
                  }}
                  className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
                    batchMode
                      ? 'border-emerald-500 bg-emerald-500 text-[#051A12]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
                >
                  <Printer className="h-3.5 w-3.5" />
                  {batchMode ? `Lote ativo (${students.length} folhas A4)` : 'Simular Emissão em Lote'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-stone-300 bg-[#FAF9F6] p-5 text-stone-900 shadow-inner sm:p-7">
                <div className="border-b-2 border-stone-800 pb-3 text-center">
                  <p className="font-mono-tech text-[9px] uppercase tracking-widest text-stone-500">
                    Modelo Demonstrativo • Secretaria de Educação
                  </p>
                  <h4 className="mt-1 font-display text-sm font-bold uppercase tracking-wide">
                    E.M. Escola Modelo — Papel Timbrado A4
                  </h4>
                </div>

                <p className="mt-5 text-center font-display text-xs font-bold uppercase tracking-widest text-stone-800">
                  {batchMode
                    ? `Lote de Conclusão (${students.length} alunos ativos)`
                    : declType === 'matricula'
                      ? 'Declaração de Matrícula'
                      : declType === 'frequencia'
                        ? 'Declaração de Frequência (CRAS / Bolsa Família)'
                        : declType === 'transferencia'
                          ? 'Solicitação de Transferência'
                          : 'Declaração de Conclusão'}
                </p>

                <p className="mt-4 text-xs leading-relaxed text-stone-700">
                  Declaramos que <strong>{selectedStudent.name}</strong>, R.A.{' '}
                  <strong>{selectedStudent.ra}</strong>, está regularmente matriculado(a) na turma{' '}
                  <strong>{selectedStudent.turma}</strong>, no período da{' '}
                  <strong>{selectedStudent.periodo}</strong>.
                </p>

                {declType === 'frequencia' && !batchMode && (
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
                            low ? 'bg-amber-200/80 font-bold text-amber-950' : ''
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

                {batchMode && (
                  <div className="mt-4 rounded-xl border border-emerald-600/30 bg-emerald-50 p-3 text-[11px] text-emerald-900">
                    Pronto para impressão contínua: {students.map((s) => s.name).join(' • ')}.
                  </div>
                )}

                <div className="mt-6 flex items-end justify-between border-t border-stone-300 pt-3 text-[10px] text-stone-500">
                  <span className="inline-flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    Prévia A4
                  </span>
                  <span>Cotia/SP • 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LISTA PILOTO */}
      {tab === 'piloto' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="Compara o PDF da SED com as planilhas do Drive e permite marcar direito de imagem e peruas escolares em 1 toque."
              />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Table2 className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>Marcadores (OBS) &amp; Lista Piloto</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-tech text-[10px] text-emerald-700 dark:text-emerald-400">
              <ClipboardCheck className="h-3 w-3" />
              Clique nas tags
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
                    {st.name}{' '}
                    <span className="font-mono-tech text-xs text-[var(--accent-gold)]">
                      • {st.turma}
                    </span>
                  </p>
                  <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    R.A. {st.ra}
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
                        className={`rounded-lg px-2.5 py-1 font-mono-tech text-[10px] font-semibold cursor-pointer ${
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

      {/* TAB 4: QUADRO ESCOLAR (QE) */}
      {tab === 'qe' && (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="O Quadro Escolar (QE) consolida ativos, movimentados e distribuição por turno automaticamente a partir das turmas."
              />
            </div>
          )}

          <div className="flex items-center gap-2 text-sm font-bold">
            <BarChart3 className="h-4 w-4 text-[var(--accent-gold)]" />
            <span>Consolidado Automático — Quadro Escolar</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Total Listado', val: qeSummary.total },
              { label: 'Alunos Ativos', val: qeSummary.ativos },
              { label: 'Movimentados (TR)', val: qeSummary.mov },
              { label: 'Infantil / Fund.', val: `${qeSummary.infantil} / ${qeSummary.fundamental}` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <p className="font-display text-2xl font-bold">{item.val}</p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs">
              <span className="font-mono-tech text-[10px] uppercase text-[var(--accent-gold)]">
                Período Manhã (07:00 às 11:40)
              </span>
              <p className="mt-1 font-display text-xl font-bold">{qeSummary.manha} alunos</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs">
              <span className="font-mono-tech text-[10px] uppercase text-[var(--accent-gold)]">
                Período Tarde (13:00 às 17:40)
              </span>
              <p className="mt-1 font-display text-xl font-bold">{qeSummary.tarde} alunos</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
