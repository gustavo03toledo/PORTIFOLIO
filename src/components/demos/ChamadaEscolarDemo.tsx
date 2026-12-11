import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CalendarOff,
  CheckCheck,
  CheckCircle2,
  Lock,
  RotateCcw,
  Save,
  Search,
  Users,
} from 'lucide-react';

type AttendanceCode = 'P' | 'F' | 'AT' | null;

interface DemoClassStudent {
  id: string;
  number: string;
  name: string;
  movedCode?: string;
  movedDate?: string;
}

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

export const ChamadaEscolarDemo: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<string>('1º ANO A');
  const [statuses, setStatuses] = useState<Record<string, AttendanceCode>>({
    '1a-1': 'P',
    '1a-2': 'P',
    '1a-3': 'F',
    '1a-5': 'P',
    '1a-6': 'AT',
  });
  const [noClassDay, setNoClassDay] = useState(false);
  const [search, setSearch] = useState('');
  const [savedMsg, setSavedMsg] = useState(
    'Toque em P (Presente), F (Falta) ou AT (Atestado) para testar o lançamento mobile-first.',
  );

  const currentClass = demoClasses[selectedClass];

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
      const code = statuses[st.id];
      if (code === 'P') p++;
      else if (code === 'F') f++;
      else if (code === 'AT') at++;
    }
    const pct = active.length > 0 ? Math.round(((p + at) / active.length) * 100) : 100;
    return { totalActive: active.length, p, f, at, pct };
  }, [currentClass, statuses]);

  const setStudentStatus = (id: string, code: AttendanceCode) => {
    if (noClassDay) return;
    setStatuses((prev) => ({ ...prev, [id]: prev[id] === code ? null : code }));
  };

  const markAllPresent = () => {
    if (noClassDay) return;
    const next: Record<string, AttendanceCode> = { ...statuses };
    for (const st of currentClass.students) {
      if (!st.movedCode) next[st.id] = 'P';
    }
    setStatuses(next);
    setSavedMsg(`Todos os alunos ativos da turma ${selectedClass} marcados como Presentes.`);
  };

  const handleSave = () => {
    setSavedMsg(
      noClassDay
        ? `Dia sem aula registrado na aba "${selectedClass}" da planilha mensal (simulado).`
        : `Chamada da turma ${selectedClass} salva na planilha mensal do Google Sheets (${metrics.p}P • ${metrics.f}F • ${metrics.at}AT) — simulado ✓`,
    );
  };

  const handleReset = () => {
    setNoClassDay(false);
    setStatuses({ '1a-1': 'P', '1a-2': 'P', '1a-3': 'F', '1a-5': 'P', '1a-6': 'AT' });
    setSearch('');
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
            <h3 className="font-display text-base font-bold sm:text-lg">
              Chamada Escolar
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Interface projetada para professores lançarem frequência em segundos pelo celular
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--text-secondary)]">
            <Calendar className="h-3.5 w-3.5 text-emerald-400" />
            11/12/2026 (Dia útil)
          </span>
          <button
            type="button"
            onClick={handleReset}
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

      <div className="p-4 sm:p-6">
        {/* Class Tabs + Quick Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(demoClasses).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setSelectedClass(cls)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedClass === cls
                    ? 'bg-emerald-500 text-[#051A12]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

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
                  ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
              }`}
            >
              <CalendarOff className="h-3.5 w-3.5" />
              {noClassDay ? 'Reativar Aula' : 'Dia Sem Aula'}
            </button>
          </div>
        </div>

        {/* Metrics + Search */}
        <div className="mt-4 grid gap-3 sm:grid-cols-12 sm:items-center">
          <div className="grid grid-cols-4 gap-2 sm:col-span-7">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-emerald-600 dark:text-emerald-400">{metrics.p}</p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Presentes</p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-rose-600 dark:text-rose-400">{metrics.f}</p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Faltas</p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-sky-600 dark:text-sky-400">{metrics.at}</p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Atestados</p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
              <p className="font-display text-base font-bold text-[var(--accent-gold)]">
                {metrics.pct}%
              </p>
              <p className="font-mono-tech text-[9px] text-[var(--text-muted)]">Freq.</p>
            </div>
          </div>

          <div className="relative sm:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar aluno na turma..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2.5 pr-3 pl-8 text-xs focus:border-emerald-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Student Roll-Call List */}
        {noClassDay ? (
          <div className="mt-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-6 text-center text-xs text-amber-800 dark:text-amber-200">
            <CalendarOff className="mx-auto h-6 w-6" />
            <p className="mt-2 font-display text-sm font-bold">Dia Sem Aula Ativo (Ex: Conselho / Feriado)</p>
            <p className="mt-1 text-[var(--text-secondary)]">
              Lançamento bloqueado automaticamente para esta data, preservando o cálculo de dias
              letivos.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            {visibleStudents.map((st) => {
              const code = statuses[st.id];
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
                        <p className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-amber-400">
                          <Lock className="h-2.5 w-2.5" />
                          Movimentado ({st.movedCode}) em {st.movedDate}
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
                            onClick={() => setStudentStatus(st.id, btnCode)}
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

        {/* Save Action Bar */}
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text-primary)] px-6 py-3 text-xs font-bold text-[var(--bg-canvas)] transition-transform hover:scale-[1.02] sm:w-auto sm:rounded-full cursor-pointer"
          >
            <Save className="h-4 w-4" />
            Salvar Chamada na Planilha (Simulado)
          </button>
        </div>
      </div>
    </div>
  );
};
