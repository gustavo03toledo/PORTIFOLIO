import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CalendarOff,
  CheckCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileHeart,
  Grid,
  Lock,
  MessageSquare,
  RotateCcw,
  Save,
  Search,
  Users,
  X,
} from 'lucide-react';
import { ComicBubble } from './ComicBubble';

type AttendanceCode = 'P' | 'F' | 'AT' | null;
type ViewTab = 'diaria' | 'grade';

interface DemoClassStudent {
  id: string;
  number: string;
  name: string;
  movedCode?: string;
  movedDate?: string;
}

const businessDays = [
  '07/12/2026',
  '08/12/2026',
  '09/12/2026',
  '10/12/2026',
  '11/12/2026',
];

const demoClasses: Record<string, { period: string; students: DemoClassStudent[] }> = {
  '1º ANO A': {
    period: 'Manhã',
    students: [
      { id: '1a-1', number: '01', name: 'ALUNO DEMO 01' },
      { id: '1a-2', number: '02', name: 'ALUNO DEMO 02' },
      { id: '1a-3', number: '03', name: 'ALUNO DEMO 03' },
      { id: '1a-4', number: '04', name: 'ALUNO DEMO 04', movedCode: 'TR', movedDate: '14/10/2026' },
      { id: '1a-5', number: '05', name: 'ALUNO DEMO 05' },
      { id: '1a-6', number: '06', name: 'ALUNO DEMO 06' },
    ],
  },
  '3º ANO B': {
    period: 'Manhã',
    students: [
      { id: '3b-1', number: '01', name: 'ESTUDANTE MODELO 01' },
      { id: '3b-2', number: '02', name: 'ESTUDANTE MODELO 02' },
      { id: '3b-3', number: '03', name: 'ESTUDANTE MODELO 03' },
      { id: '3b-4', number: '04', name: 'ESTUDANTE MODELO 04' },
      { id: '3b-5', number: '05', name: 'ESTUDANTE MODELO 05', movedCode: 'BXTR', movedDate: '03/11/2026' },
    ],
  },
  '5º ANO C': {
    period: 'Tarde',
    students: [
      { id: '5c-1', number: '01', name: 'DISCENTE EXEMPLO 01' },
      { id: '5c-2', number: '02', name: 'DISCENTE EXEMPLO 02' },
      { id: '5c-3', number: '03', name: 'DISCENTE EXEMPLO 03' },
      { id: '5c-4', number: '04', name: 'DISCENTE EXEMPLO 04' },
    ],
  },
};

const initialByDate: Record<string, Record<string, AttendanceCode>> = {
  '07/12/2026': { '1a-1': 'P', '1a-2': 'P', '1a-3': 'P', '1a-5': 'P', '1a-6': 'P' },
  '08/12/2026': { '1a-1': 'P', '1a-2': 'F', '1a-3': 'P', '1a-5': 'P', '1a-6': 'P' },
  '09/12/2026': { '1a-1': 'P', '1a-2': 'P', '1a-3': 'P', '1a-5': 'AT', '1a-6': 'P' },
  '10/12/2026': { '1a-1': 'P', '1a-2': 'P', '1a-3': 'F', '1a-5': 'P', '1a-6': 'P' },
  '11/12/2026': { '1a-1': 'P', '1a-2': 'P', '1a-3': 'F', '1a-5': 'P', '1a-6': 'AT' },
};

export const ChamadaEscolarDemo: React.FC = () => {
  const [viewTab, setViewTab] = useState<ViewTab>('diaria');
  const [showTips, setShowTips] = useState(true);
  const [selectedClass, setSelectedClass] = useState<string>('1º ANO A');
  const [dayIndex, setDayIndex] = useState<number>(4); // 11/12/2026
  const [recordsByDate, setRecordsByDate] =
    useState<Record<string, Record<string, AttendanceCode>>>(initialByDate);
  const [certificates, setCertificates] = useState<Record<string, string>>({
    '1a-6': 'Atestado médico (2 dias)',
  });
  const [certStudent, setCertStudent] = useState<DemoClassStudent | null>(null);
  const [certNote, setCertNote] = useState('Atestado médico (2 dias)');
  const [noClassDay, setNoClassDay] = useState(false);
  const [search, setSearch] = useState('');
  const [savedMsg, setSavedMsg] = useState(
    'Navegue pelos dias úteis, lance P/F/AT ou veja a Grade Mensal atualizar ao vivo.',
  );

  const currentDate = businessDays[dayIndex];
  const currentClass = demoClasses[selectedClass];
  const currentDayStatuses = recordsByDate[currentDate] ?? {};

  const visibleStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return currentClass.students.filter((s) => !q || s.name.toLowerCase().includes(q));
  }, [currentClass, search]);

  const metrics = useMemo(() => {
    const active = currentClass.students.filter((s) => !s.movedCode);
    let p = 0;
    let f = 0;
    let at = 0;
    for (const st of active) {
      const code = currentDayStatuses[st.id];
      if (code === 'P') p++;
      else if (code === 'F') f++;
      else if (code === 'AT') at++;
    }
    const pct = active.length > 0 ? Math.round(((p + at) / active.length) * 100) : 100;
    return { totalActive: active.length, p, f, at, pct };
  }, [currentClass, currentDayStatuses]);

  const setStudentStatus = (st: DemoClassStudent, code: AttendanceCode) => {
    if (noClassDay) return;
    if (code === 'AT' && currentDayStatuses[st.id] !== 'AT') {
      setCertStudent(st);
      setCertNote(certificates[st.id] || 'Atestado médico (2 dias)');
    }
    setRecordsByDate((prev) => ({
      ...prev,
      [currentDate]: {
        ...(prev[currentDate] ?? {}),
        [st.id]: prev[currentDate]?.[st.id] === code ? null : code,
      },
    }));
  };

  const confirmCertificate = () => {
    if (!certStudent) return;
    setCertificates((prev) => ({ ...prev, [certStudent.id]: certNote.trim() || 'Atestado registrado' }));
    setSavedMsg(`Atestado vinculado a ${certStudent.name} (${certNote.trim() || 'registrado'}).`);
    setCertStudent(null);
  };

  const markAllPresent = () => {
    if (noClassDay) return;
    const nextDay = { ...(recordsByDate[currentDate] ?? {}) };
    for (const st of currentClass.students) {
      if (!st.movedCode) nextDay[st.id] = 'P';
    }
    setRecordsByDate((prev) => ({ ...prev, [currentDate]: nextDay }));
    setSavedMsg(`Todos os alunos ativos de ${selectedClass} marcados como Presentes (${currentDate}).`);
  };

  const handleSave = () => {
    setSavedMsg(
      noClassDay
        ? `Dia sem aula gravado na aba "${selectedClass}" (${currentDate}).`
        : `Chamada de ${selectedClass} (${currentDate}) salva na aba mensal: ${metrics.p}P • ${metrics.f}F • ${metrics.at}AT ✓`,
    );
  };

  const handleReset = () => {
    setNoClassDay(false);
    setRecordsByDate(initialByDate);
    setDayIndex(4);
    setSearch('');
    setCertStudent(null);
    setSavedMsg('Demonstração restaurada ao estado inicial.');
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] bg-gradient-to-r from-emerald-500/12 via-[var(--bg-surface-elevated)] to-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-[#051A12] shadow-md">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold sm:text-lg">Chamada Escolar</h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Chamada diária por data útil, registro de atestados e grade mensal
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1">
            <button
              type="button"
              onClick={() => setViewTab('diaria')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                viewTab === 'diaria'
                  ? 'bg-emerald-500 text-[#051A12]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Chamada
            </button>
            <button
              type="button"
              onClick={() => setViewTab('grade')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                viewTab === 'grade'
                  ? 'bg-emerald-500 text-[#051A12]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              Grade Mensal
            </button>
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

      {/* Feedback Banner */}
      <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-emerald-500/10 px-4 py-2 text-xs text-emerald-700 dark:text-emerald-400 sm:px-5">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>{savedMsg}</span>
      </div>

      {/* Certificate inline drawer */}
      {certStudent && (
        <div className="border-b border-sky-500/30 bg-sky-500/10 p-4 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
              <FileHeart className="h-4 w-4" />
              Registrar Atestado — {certStudent.name}
            </span>
            <button
              type="button"
              onClick={() => setCertStudent(null)}
              className="rounded-lg p-1 text-[var(--text-muted)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={certNote}
              onChange={(e) => setCertNote(e.target.value)}
              className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs"
            />
            <button
              type="button"
              onClick={confirmCertificate}
              className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-[#051524] cursor-pointer"
            >
              Salvar Atestado
            </button>
          </div>
        </div>
      )}

      {viewTab === 'diaria' ? (
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="As setas pulam sábados e domingos automaticamente, e alunos transferidos (TR) já chegam bloqueados da Lista Piloto."
              />
            </div>
          )}

          {/* Class Tabs + Business Day Stepper */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(demoClasses).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setSelectedClass(cls)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer ${
                    selectedClass === cls
                      ? 'bg-emerald-500 text-[#051A12]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>

            {/* Business day selector */}
            <div className="flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1">
              <button
                type="button"
                disabled={dayIndex === 0}
                onClick={() => setDayIndex((i) => Math.max(0, i - 1))}
                className="rounded-lg p-1.5 text-[var(--text-secondary)] disabled:opacity-30 cursor-pointer"
                aria-label="Dia útil anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 px-2 font-mono-tech text-[11px] font-semibold">
                <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                {currentDate}
              </span>
              <button
                type="button"
                disabled={dayIndex === businessDays.length - 1}
                onClick={() => setDayIndex((i) => Math.min(businessDays.length - 1, i + 1))}
                className="rounded-lg p-1.5 text-[var(--text-secondary)] disabled:opacity-30 cursor-pointer"
                aria-label="Próximo dia útil"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Actions + Metrics */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={markAllPresent}
                disabled={noClassDay}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 disabled:opacity-40 dark:text-emerald-400 cursor-pointer"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Todos Presentes
              </button>
              <button
                type="button"
                onClick={() => setNoClassDay((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  noClassDay
                    ? 'border-amber-500 bg-amber-500/20 text-amber-800 dark:text-amber-300'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                }`}
              >
                <CalendarOff className="h-3.5 w-3.5" />
                {noClassDay ? 'Reativar Aula' : 'Dia Sem Aula'}
              </button>
            </div>

            <div className="relative w-full sm:w-52">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar aluno..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pr-3 pl-8 text-xs focus:border-emerald-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-emerald-600 dark:text-emerald-400">
                {metrics.p}
              </p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Presentes</p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-rose-600 dark:text-rose-400">
                {metrics.f}
              </p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Faltas</p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-sky-600 dark:text-sky-400">
                {metrics.at}
              </p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Atestados</p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-[var(--accent-gold)]">
                {metrics.pct}%
              </p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Freq.</p>
            </div>
          </div>

          {/* Roll-call list */}
          {noClassDay ? (
            <div className="mt-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-6 text-center text-xs text-amber-800 dark:text-amber-200">
              <CalendarOff className="mx-auto h-6 w-6" />
              <p className="mt-2 font-display text-sm font-bold">Dia Sem Aula Ativo</p>
              <p className="mt-1 text-[var(--text-secondary)]">
                Lançamento bloqueado para esta data, preservando o cálculo de dias letivos.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-2">
              {visibleStudents.map((st) => {
                const code = currentDayStatuses[st.id];
                const blocked = Boolean(st.movedCode);
                return (
                  <div
                    key={st.id}
                    className={`flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-3 ${
                      blocked
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 opacity-65'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {st.number}.
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold sm:text-sm">{st.name}</p>
                        {blocked && (
                          <p className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-amber-700 dark:text-amber-400">
                            <Lock className="h-2.5 w-2.5" />
                            Movimentado ({st.movedCode}) em {st.movedDate}
                          </p>
                        )}
                        {!blocked && code === 'AT' && certificates[st.id] && (
                          <p className="font-mono-tech text-[10px] text-sky-600 dark:text-sky-400">
                            {certificates[st.id]}
                          </p>
                        )}
                      </div>
                    </div>

                    {blocked ? (
                      <span className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 font-mono-tech text-[10px] font-bold text-amber-800 dark:text-amber-300">
                        BLOQUEADO ({st.movedCode})
                      </span>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        {(
                          [
                            ['P', 'bg-emerald-500 text-[#051A12] border-emerald-500'],
                            ['F', 'bg-rose-500 text-white border-rose-500'],
                            ['AT', 'bg-sky-500 text-[#051524] border-sky-500'],
                          ] as const
                        ).map(([btnCode, activeCls]) => {
                          const isSelected = code === btnCode;
                          return (
                            <button
                              key={btnCode}
                              type="button"
                              onClick={() => setStudentStatus(st, btnCode)}
                              className={`h-9 min-w-[40px] rounded-xl border font-mono-tech text-xs font-bold transition-transform active:scale-95 cursor-pointer ${
                                isSelected
                                  ? activeCls
                                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                              }`}
                            >
                              {btnCode}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] px-6 py-3 text-xs font-bold text-[var(--bg-canvas)] sm:w-auto sm:rounded-full cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Salvar Chamada
            </button>
          </div>
        </div>
      ) : (
        /* GRADE MENSAL VIEW */
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="A Grade Mensal espelha a aba da turma na planilha do Google Sheets — tudo que você marcar na chamada aparece aqui na hora."
              />
            </div>
          )}

          <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <table className="w-full min-w-[460px] text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono-tech text-[10px] text-[var(--text-muted)]">
                  <th className="px-3.5 py-2.5">Aluno ({selectedClass})</th>
                  {businessDays.map((d) => (
                    <th key={d} className="px-2 py-2.5 text-center">
                      {d.slice(0, 5)}
                    </th>
                  ))}
                  <th className="px-3 py-2.5 text-right">Faltas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {currentClass.students.map((st) => {
                  const faltas = businessDays.filter((d) => recordsByDate[d]?.[st.id] === 'F').length;
                  return (
                    <tr key={st.id}>
                      <td className="px-3.5 py-2.5 font-semibold">
                        {st.number}. {st.name}
                      </td>
                      {businessDays.map((d) => {
                        const val = st.movedCode ? st.movedCode : recordsByDate[d]?.[st.id] ?? '—';
                        return (
                          <td key={d} className="px-2 py-2.5 text-center font-mono-tech text-[11px]">
                            <span
                              className={`inline-block min-w-[26px] rounded-md px-1.5 py-0.5 font-bold ${
                                val === 'P'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                                  : val === 'F'
                                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
                                    : val === 'AT'
                                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-400'
                                      : st.movedCode
                                        ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                                        : 'text-[var(--text-muted)]'
                              }`}
                            >
                              {val}
                            </span>
                          </td>
                        );
                      })}
                      <td className="px-3 py-2.5 text-right font-mono-tech font-bold">
                        {st.movedCode ? '—' : faltas}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
