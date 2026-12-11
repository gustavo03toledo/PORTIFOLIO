import React, { useMemo, useState } from 'react';
import {
  BellRing,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  FilePlus2,
  FileWarning,
  GraduationCap,
  MailCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  Upload,
  UserCheck,
  XCircle,
} from 'lucide-react';

type RoleView = 'admin' | 'aluno';
type StageStatus = 'Ativo' | 'Convalidação' | 'Encerrado';
type DocStatus = 'Em análise' | 'Aprovado' | 'Rejeitado';

interface DemoDocument {
  id: string;
  studentName: string;
  ra: string;
  course: string;
  company: string;
  modality: 'Supervisionado' | 'Convalidação CLT';
  stageStatus: StageStatus;
  docType: string;
  submittedAt: string;
  dueDate: string;
  status: DocStatus;
  reason?: string;
}

const initialDocs: DemoDocument[] = [
  {
    id: 'DOC-2026-014',
    studentName: 'Lucas Mendes (Você no Portal)',
    ra: '2840482311001',
    course: 'DSM — Noturno',
    company: 'TechNova Soluções Ltda.',
    modality: 'Supervisionado',
    stageStatus: 'Ativo',
    docType: 'Relatório Semestral de Atividades (Ciclo 2)',
    submittedAt: 'Hoje, 09:15',
    dueDate: '20/12/2026',
    status: 'Em análise',
  },
  {
    id: 'DOC-2026-013',
    studentName: 'Mariana Costa',
    ra: '2840482321044',
    course: 'DSM — Manhã',
    company: 'InovaCloud Sistemas S.A.',
    modality: 'Supervisionado',
    stageStatus: 'Ativo',
    docType: 'Termo Aditivo de Prorrogação',
    submittedAt: 'Ontem, 16:40',
    dueDate: '18/12/2026',
    status: 'Em análise',
  },
  {
    id: 'DOC-2026-012',
    studentName: 'Rafael Oliveira',
    ra: '2840482221089',
    course: 'Gestão Empresarial',
    company: 'Logística Paulista Ltda.',
    modality: 'Convalidação CLT',
    stageStatus: 'Convalidação',
    docType: 'Comprovante de Vínculo CLT + Plano de Trabalho',
    submittedAt: '09/12/2026',
    dueDate: '15/12/2026',
    status: 'Aprovado',
  },
  {
    id: 'DOC-2026-011',
    studentName: 'Beatriz Almeida',
    ra: '2840482411018',
    course: 'DSM — Noturno',
    company: 'Vértice Digital Studio',
    modality: 'Supervisionado',
    stageStatus: 'Ativo',
    docType: 'Termo de Compromisso (TCE)',
    submittedAt: '08/12/2026',
    dueDate: '12/12/2026',
    status: 'Rejeitado',
    reason: 'Faltou assinatura digital do supervisor da empresa concedente na página 3.',
  },
  {
    id: 'DOC-2026-010',
    studentName: 'Thiago Ferreira',
    ra: '2840482111033',
    course: 'Comércio Exterior',
    company: 'GlobalPort Trading',
    modality: 'Supervisionado',
    stageStatus: 'Encerrado',
    docType: 'Termo de Realização / Encerramento Final',
    submittedAt: '02/12/2026',
    dueDate: '05/12/2026',
    status: 'Aprovado',
  },
];

export const SgeFatecDemo: React.FC = () => {
  const [role, setRole] = useState<RoleView>('admin');
  const [docs, setDocs] = useState<DemoDocument[]>(initialDocs);
  const [filterTab, setFilterTab] = useState<'todos' | 'analise' | 'aprovados' | 'rejeitados'>(
    'todos',
  );
  const [search, setSearch] = useState('');
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [newDocType, setNewDocType] = useState('Termo Aditivo de Alteração de Horário');
  const [emailLog, setEmailLog] = useState<string>(
    'Sistema pronto — todas as aprovações disparam e-mail automático via Gmail API (simulado).',
  );

  const stats = useMemo(() => {
    const uniqueStudents = new Set(docs.map((d) => d.ra)).size;
    const activeCount = docs.filter((d) => d.stageStatus !== 'Encerrado').length;
    const pendingCount = docs.filter((d) => d.status === 'Em análise').length;
    const rejectedCount = docs.filter((d) => d.status === 'Rejeitado').length;
    return { uniqueStudents, activeCount, pendingCount, rejectedCount };
  }, [docs]);

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return docs.filter((d) => {
      const matchTab =
        filterTab === 'todos' ||
        (filterTab === 'analise' && d.status === 'Em análise') ||
        (filterTab === 'aprovados' && d.status === 'Aprovado') ||
        (filterTab === 'rejeitados' && d.status === 'Rejeitado');
      const matchQuery =
        !q ||
        d.studentName.toLowerCase().includes(q) ||
        d.ra.includes(q) ||
        d.company.toLowerCase().includes(q) ||
        d.docType.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
  }, [docs, filterTab, search]);

  const studentDocs = useMemo(() => docs.filter((d) => d.ra === '2840482311001'), [docs]);

  const handleApprove = (doc: DemoDocument) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === doc.id ? { ...d, status: 'Aprovado', reason: undefined } : d)),
    );
    setRejectingId(null);
    setEmailLog(
      `Gmail API (Simulado): E-mail de DEFERIMENTO enviado para ${doc.studentName} (${doc.docType}) + arquivo arquivado na pasta do Drive.`,
    );
  };

  const handleConfirmReject = (doc: DemoDocument) => {
    const finalReason =
      rejectReason.trim() || 'Ajustar campos obrigatórios conforme Lei nº 11.788/08 e reenviar PDF.';
    setDocs((prev) =>
      prev.map((d) => (d.id === doc.id ? { ...d, status: 'Rejeitado', reason: finalReason } : d)),
    );
    setRejectingId(null);
    setRejectReason('');
    setEmailLog(
      `Gmail API (Simulado): Notificação de PENDÊNCIA enviada para ${doc.studentName} com motivo registrado.`,
    );
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `DOC-2026-0${docs.length + 11}`;
    const created: DemoDocument = {
      id,
      studentName: 'Lucas Mendes (Você no Portal)',
      ra: '2840482311001',
      course: 'DSM — Noturno',
      company: 'TechNova Soluções Ltda.',
      modality: 'Supervisionado',
      stageStatus: 'Ativo',
      docType: newDocType,
      submittedAt: 'Agora mesmo',
      dueDate: '28/12/2026',
      status: 'Em análise',
    };
    setDocs((prev) => [created, ...prev]);
    setEmailLog(
      `Google Drive API (Simulado): PDF "${newDocType}" catalogado na pasta do aluno e enviado para a fila da secretaria. Troque para "Visão Administrativa" para aprová-lo!`,
    );
  };

  const handleReset = () => {
    setDocs(initialDocs);
    setFilterTab('todos');
    setSearch('');
    setRejectingId(null);
    setRejectReason('');
    setEmailLog('Dados fictícios restaurados ao estado inicial.');
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
      {/* App Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] bg-gradient-to-r from-[#8B2635]/15 via-[var(--bg-surface-elevated)] to-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8B2635] text-white shadow-md">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-bold leading-tight sm:text-lg">
                SGE-FATEC Cotia
              </h3>
              <span className="rounded-full bg-[var(--accent-gold-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent-gold)]">
                MVP 13 • Lei 11.788/08
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Alterne entre Secretaria (Admin) e Portal do Aluno para testar o fluxo completo
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1">
            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                role === 'admin'
                  ? 'bg-[#8B2635] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </button>
            <button
              type="button"
              onClick={() => setRole('aluno')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                role === 'aluno'
                  ? 'bg-[var(--accent-gold)] text-[#111]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Portal Aluno
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            title="Resetar demonstração"
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resetar</span>
          </button>
        </div>
      </div>

      {/* Live Simulated Gmail / Drive Event Log */}
      <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-400 sm:px-5">
        <MailCheck className="h-4 w-4 shrink-0" />
        <span className="min-w-0 leading-snug">{emailLog}</span>
      </div>

      {role === 'admin' ? (
        <div className="p-4 sm:p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Alunos', value: stats.uniqueStudents, tone: 'text-[var(--text-primary)]' },
              { label: 'Estágios Ativos', value: stats.activeCount, tone: 'text-emerald-600 dark:text-emerald-400' },
              {
                label: 'Docs em Análise',
                value: stats.pendingCount,
                tone: 'text-[var(--accent-gold)]',
              },
              { label: 'Docs Rejeitados', value: stats.rejectedCount, tone: 'text-rose-600 dark:text-rose-400' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
              >
                <p className={`font-display text-2xl font-bold ${stat.tone}`}>{stat.value}</p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Filter Bar */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['todos', 'Todos'],
                  ['analise', `Em análise (${stats.pendingCount})`],
                  ['aprovados', 'Aprovados'],
                  ['rejeitados', `Rejeitados (${stats.rejectedCount})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterTab(key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    filterTab === key
                      ? 'bg-[var(--accent-gold)] text-[#111]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar aluno, RA ou empresa..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
            </div>
          </div>

          {/* Document Queue */}
          <div className="mt-4 space-y-3">
            {filteredDocs.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-8 text-center text-xs text-[var(--text-muted)]">
                Nenhum documento encontrado neste filtro.
              </div>
            ) : (
              filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                          {doc.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold ${
                            doc.status === 'Aprovado'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                              : doc.status === 'Rejeitado'
                                ? 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
                                : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                          }`}
                        >
                          {doc.status === 'Aprovado' && <CheckCircle2 className="h-3 w-3" />}
                          {doc.status === 'Rejeitado' && <FileWarning className="h-3 w-3" />}
                          {doc.status === 'Em análise' && <Clock className="h-3 w-3" />}
                          {doc.status}
                        </span>
                        <span className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                          {doc.modality}
                        </span>
                      </div>

                      <h4 className="mt-2 font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {doc.docType}
                      </h4>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
                        <span>
                          <strong>{doc.studentName}</strong> • RA {doc.ra}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-[var(--accent-gold)]" />
                          {doc.company}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                          Prazo: {doc.dueDate}
                        </span>
                      </div>

                      {doc.reason && (
                        <p className="mt-2 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                          Motivo registrado: {doc.reason}
                        </p>
                      )}
                    </div>

                    {/* Interactive Admin Triage Actions */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {doc.status !== 'Aprovado' && (
                        <button
                          type="button"
                          onClick={() => handleApprove(doc)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-[#051B11] transition-transform hover:scale-[1.02] cursor-pointer"
                        >
                          <FileCheck2 className="h-3.5 w-3.5" />
                          Deferir
                        </button>
                      )}
                      {doc.status !== 'Rejeitado' && (
                        <button
                          type="button"
                          onClick={() => {
                            setRejectingId(doc.id);
                            setRejectReason('');
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-500/20 dark:text-rose-400 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Indeferir
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Inline Rejection Reason Drawer */}
                  {rejectingId === doc.id && (
                    <div className="mt-3 flex flex-col gap-2 rounded-xl border border-rose-500/30 bg-[var(--bg-surface)] p-3 sm:flex-row">
                      <input
                        type="text"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        placeholder="Informe o motivo da pendência (será enviado ao e-mail do aluno)..."
                        className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-rose-400 focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleConfirmReject(doc)}
                          className="rounded-lg bg-rose-500 px-3 py-2 text-xs font-semibold text-white cursor-pointer"
                        >
                          Confirmar
                        </button>
                        <button
                          type="button"
                          onClick={() => setRejectingId(null)}
                          className="rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs text-[var(--text-secondary)] cursor-pointer"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        /* PORTAL DO ALUNO VIEW */
        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-gold)]">
                Estágio Ativo • FATEC Cotia
              </p>
              <h4 className="mt-1 font-display text-base font-bold">Lucas Mendes</h4>
              <p className="text-xs text-[var(--text-secondary)]">
                RA 2840482311001 • DSM (Noturno)
              </p>
              <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                <p className="font-semibold">TechNova Soluções Ltda.</p>
                <p className="mt-0.5 text-[var(--text-muted)]">
                  Supervisionado • Vigência: 01/03/2026 a 28/02/2027
                </p>
              </div>
            </div>

            <form
              onSubmit={handleStudentSubmit}
              className="rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--bg-canvas)] p-4"
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                <FilePlus2 className="h-4 w-4 text-[var(--accent-gold)]" />
                <span>Enviar Novo Documento (PDF)</span>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Simule o envio de um documento oficial para testar a fila de análise do Admin.
              </p>

              <select
                value={newDocType}
                onChange={(e) => setNewDocType(e.target.value)}
                className="mt-3 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
              >
                <option value="Termo Aditivo de Alteração de Horário">
                  Termo Aditivo de Alteração de Horário
                </option>
                <option value="Relatório Final de Estágio (Ciclo 3)">
                  Relatório Final de Estágio (Ciclo 3)
                </option>
                <option value="Pedido de Encerramento Normal">Pedido de Encerramento Normal</option>
                <option value="Termo de Rescisão Antecipada">Termo de Rescisão Antecipada</option>
              </select>

              <button
                type="submit"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-4 py-2.5 text-xs font-bold text-[#111] transition-transform hover:scale-[1.01] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                Enviar PDF para Secretaria
              </button>
            </form>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-bold">
                Meus Documentos Enviados ({studentDocs.length})
              </h4>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-emerald-400">
                <BellRing className="h-3 w-3" />
                Status em tempo real
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {studentDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      {doc.id} • {doc.submittedAt}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold ${
                        doc.status === 'Aprovado'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : doc.status === 'Rejeitado'
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                      }`}
                    >
                      {doc.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold">{doc.docType}</p>
                  {doc.reason && (
                    <p className="mt-2 rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300">
                      Secretaria: {doc.reason}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
