import React, { useMemo, useState } from 'react';
import {
  BellRing,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  FilePlus2,
  FileSignature,
  FileWarning,
  GraduationCap,
  MailCheck,
  MessageSquare,
  RotateCcw,
  Search,
  ShieldCheck,
  Upload,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { ComicBubble } from './ComicBubble';

type RoleView = 'admin' | 'aluno';
type Modality = 'Supervisionado' | 'Convalidação CLT';
type StageStatus = 'Ativo' | 'Encerrado';
type DocStatus = 'Em análise' | 'Aprovado' | 'Rejeitado';

interface DemoDocument {
  id: string;
  studentName: string;
  ra: string;
  course: string;
  company: string;
  agent: string;
  modality: Modality;
  stageStatus: StageStatus;
  docType: string;
  submittedAt: string;
  dueDate: string;
  overdue?: boolean;
  signedPdfAttached?: boolean;
  status: DocStatus;
  reason?: string;
}

const initialDocs: DemoDocument[] = [
  {
    id: 'DOC-014',
    studentName: 'Lucas Mendes',
    ra: '2840482311001',
    course: 'DSM • Noturno',
    company: 'TechNova Soluções Ltda.',
    agent: 'CIEE',
    modality: 'Supervisionado',
    stageStatus: 'Ativo',
    docType: 'Relatório Semestral (Ciclo 2)',
    submittedAt: 'Hoje, 09:15',
    dueDate: '20/12/2026',
    status: 'Em análise',
  },
  {
    id: 'DOC-013',
    studentName: 'Mariana Costa',
    ra: '2840482321044',
    course: 'DSM • Manhã',
    company: 'InovaCloud Sistemas S.A.',
    agent: 'NUBE',
    modality: 'Supervisionado',
    stageStatus: 'Ativo',
    docType: 'Termo Aditivo de Prorrogação',
    submittedAt: 'Ontem, 16:40',
    dueDate: '18/12/2026',
    status: 'Em análise',
  },
  {
    id: 'DOC-012',
    studentName: 'Rafael Oliveira',
    ra: '2840482221089',
    course: 'Gestão Empresarial',
    company: 'Logística Paulista Ltda.',
    agent: 'Direto (CLT)',
    modality: 'Convalidação CLT',
    stageStatus: 'Ativo',
    docType: 'Vínculo CLT + Plano de Atividades',
    submittedAt: '09/12/2026',
    dueDate: '15/12/2026',
    signedPdfAttached: true,
    status: 'Aprovado',
  },
  {
    id: 'DOC-011',
    studentName: 'Beatriz Almeida',
    ra: '2840482411018',
    course: 'DSM • Noturno',
    company: 'Vértice Digital Studio',
    agent: 'IEL',
    modality: 'Supervisionado',
    stageStatus: 'Ativo',
    docType: 'Termo de Compromisso (TCE)',
    submittedAt: '08/12/2026',
    dueDate: '05/12/2026',
    overdue: true,
    status: 'Rejeitado',
    reason: 'Faltou assinatura digital do supervisor da empresa na página 3.',
  },
  {
    id: 'DOC-010',
    studentName: 'Thiago Ferreira',
    ra: '2840482111033',
    course: 'Comércio Exterior',
    company: 'GlobalPort Trading',
    agent: 'CIEE',
    modality: 'Supervisionado',
    stageStatus: 'Encerrado',
    docType: 'Termo de Encerramento Final',
    submittedAt: '02/12/2026',
    dueDate: '05/12/2026',
    signedPdfAttached: true,
    status: 'Aprovado',
  },
];

export const SgeFatecDemo: React.FC = () => {
  const [role, setRole] = useState<RoleView>('admin');
  const [showTips, setShowTips] = useState(true);
  const [docs, setDocs] = useState<DemoDocument[]>(initialDocs);
  const [subtab, setSubtab] = useState<'todos' | 'supervisionado' | 'convalidacao' | 'encerrados'>(
    'todos',
  );
  const [quickChip, setQuickChip] = useState<'all' | 'analise' | 'rejeitados' | 'atrasados'>('all');
  const [search, setSearch] = useState('');
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [attachSignedPdf, setAttachSignedPdf] = useState(true);
  const [newDocType, setNewDocType] = useState('Termo Aditivo de Alteração de Horário');
  const [emailLog, setEmailLog] = useState(
    'Pronto — aprovações disparam e-mail automático e arquivam o PDF no Drive.',
  );

  const stats = useMemo(() => {
    const uniqueStudents = new Set(docs.map((d) => d.ra)).size;
    const activeCount = docs.filter((d) => d.stageStatus === 'Ativo').length;
    const pendingCount = docs.filter((d) => d.status === 'Em análise').length;
    const rejectedCount = docs.filter((d) => d.status === 'Rejeitado').length;
    return { uniqueStudents, activeCount, pendingCount, rejectedCount };
  }, [docs]);

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return docs.filter((d) => {
      const matchSub =
        subtab === 'todos' ||
        (subtab === 'supervisionado' && d.modality === 'Supervisionado') ||
        (subtab === 'convalidacao' && d.modality === 'Convalidação CLT') ||
        (subtab === 'encerrados' && d.stageStatus === 'Encerrado');

      const matchChip =
        quickChip === 'all' ||
        (quickChip === 'analise' && d.status === 'Em análise') ||
        (quickChip === 'rejeitados' && d.status === 'Rejeitado') ||
        (quickChip === 'atrasados' && Boolean(d.overdue));

      const matchQuery =
        !q ||
        d.studentName.toLowerCase().includes(q) ||
        d.ra.includes(q) ||
        d.company.toLowerCase().includes(q) ||
        d.agent.toLowerCase().includes(q) ||
        d.docType.toLowerCase().includes(q);

      return matchSub && matchChip && matchQuery;
    });
  }, [docs, subtab, quickChip, search]);

  const studentDocs = useMemo(() => docs.filter((d) => d.ra === '2840482311001'), [docs]);

  const handleApprove = (doc: DemoDocument) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? {
              ...d,
              status: 'Aprovado',
              reason: undefined,
              overdue: false,
              signedPdfAttached: attachSignedPdf,
            }
          : d,
      ),
    );
    setRejectingId(null);
    setEmailLog(
      `Gmail API: Deferimento enviado para ${doc.studentName}${
        attachSignedPdf ? ' com PDF assinado anexado' : ''
      } e arquivado no Drive.`,
    );
  };

  const handleConfirmReject = (doc: DemoDocument) => {
    const finalReason =
      rejectReason.trim() || 'Ajustar campos obrigatórios conforme Lei nº 11.788/08 e reenviar.';
    setDocs((prev) =>
      prev.map((d) => (d.id === doc.id ? { ...d, status: 'Rejeitado', reason: finalReason } : d)),
    );
    setRejectingId(null);
    setRejectReason('');
    setEmailLog(`Gmail API: E-mail de pendência enviado para ${doc.studentName} com o motivo.`);
  };

  const handleTriggerReminders = () => {
    setEmailLog(
      'Trigger diário executado: lembretes de prazo de relatório semestral enviados para alunos com vencimento próximo.',
    );
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `DOC-0${docs.length + 11}`;
    const created: DemoDocument = {
      id,
      studentName: 'Lucas Mendes',
      ra: '2840482311001',
      course: 'DSM • Noturno',
      company: 'TechNova Soluções Ltda.',
      agent: 'CIEE',
      modality: 'Supervisionado',
      stageStatus: 'Ativo',
      docType: newDocType,
      submittedAt: 'Agora mesmo',
      dueDate: '28/12/2026',
      status: 'Em análise',
    };
    setDocs((prev) => [created, ...prev]);
    setEmailLog(
      `Drive API: PDF "${newDocType}" salvo na pasta do aluno. Troque para "Admin" para aprová-lo!`,
    );
  };

  const handleStudentResend = (doc: DemoDocument) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? { ...d, status: 'Em análise', reason: undefined, submittedAt: 'Reenviado agora' }
          : d,
      ),
    );
    setEmailLog(`Documento "${doc.docType}" reenviado para nova análise da secretaria.`);
  };

  const handleReset = () => {
    setDocs(initialDocs);
    setSubtab('todos');
    setQuickChip('all');
    setSearch('');
    setRejectingId(null);
    setEmailLog('Demonstração restaurada ao estado inicial.');
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
      {/* Header */}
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
                Lei 11.788/08
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Alterne entre Admin e Portal do Aluno para testar envio e triagem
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
              Aluno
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

      {/* Live Event Log */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-400 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <MailCheck className="h-4 w-4 shrink-0" />
          <span className="leading-snug">{emailLog}</span>
        </div>
        {role === 'admin' && (
          <button
            type="button"
            onClick={handleTriggerReminders}
            className="hidden shrink-0 items-center gap-1 rounded-lg border border-emerald-500/35 bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 sm:inline-flex cursor-pointer"
          >
            <BellRing className="h-3 w-3" />
            Rodar Lembretes
          </button>
        )}
      </div>

      {role === 'admin' ? (
        <div className="p-4 sm:p-6">
          {/* Comic Bubble explaining real architecture */}
          {showTips && (
            <div className="mb-4 flex flex-wrap gap-3">
              <ComicBubble
                tail="top-left"
                text="No sistema original, a triagem organiza ~900 docs/ano direto no Sheets e Drive, com trigger diário de prazos."
              />
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Alunos', value: stats.uniqueStudents, tone: 'text-[var(--text-primary)]' },
              {
                label: 'Estágios Ativos',
                value: stats.activeCount,
                tone: 'text-emerald-600 dark:text-emerald-400',
              },
              {
                label: 'Em Análise',
                value: stats.pendingCount,
                tone: 'text-[var(--accent-gold)]',
              },
              {
                label: 'Rejeitados',
                value: stats.rejectedCount,
                tone: 'text-rose-600 dark:text-rose-400',
              },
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

          {/* Real Subtabs (Supervisionado / Convalidação / Encerrados) + Search */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['todos', 'Todos'],
                  ['supervisionado', 'Supervisionado'],
                  ['convalidacao', 'Convalidação CLT'],
                  ['encerrados', 'Encerrados'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSubtab(key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    subtab === key
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Aluno, RA, empresa ou CIEE..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pr-3 pl-8 text-xs focus:border-[var(--accent-gold)] focus:outline-none"
              />
            </div>
          </div>

          {/* Operational Quick Chips + Signed PDF Toggle */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', 'Fila completa'],
                  ['analise', 'Em análise'],
                  ['rejeitados', 'Rejeitados'],
                  ['atrasados', 'Prazo atrasado'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setQuickChip(key)}
                  className={`rounded-full px-2.5 py-1 font-mono-tech text-[10px] font-medium cursor-pointer ${
                    quickChip === key
                      ? 'bg-[var(--accent-gold)] text-[#111]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={attachSignedPdf}
                onChange={(e) => setAttachSignedPdf(e.target.checked)}
                className="accent-[var(--accent-gold)]"
              />
              <span>Anexar PDF assinado ao deferir</span>
            </label>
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
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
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
                          {doc.agent}
                        </span>
                        {doc.signedPdfAttached && (
                          <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-emerald-600 dark:text-emerald-400">
                            <FileSignature className="h-3 w-3" />
                            PDF Assinado
                          </span>
                        )}
                      </div>

                      <h4 className="mt-2 font-display text-sm font-bold sm:text-base">
                        {doc.docType}
                      </h4>

                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
                        <span>
                          <strong>{doc.studentName}</strong> • RA {doc.ra}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-[var(--accent-gold)]" />
                          {doc.company}
                        </span>
                        <span
                          className={`font-mono-tech text-[11px] ${
                            doc.overdue
                              ? 'font-bold text-rose-600 dark:text-rose-400'
                              : 'text-[var(--text-muted)]'
                          }`}
                        >
                          Prazo: {doc.dueDate}
                        </span>
                      </div>

                      {doc.reason && (
                        <p className="mt-2 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                          Pendência: {doc.reason}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {doc.status !== 'Aprovado' && (
                        <button
                          type="button"
                          onClick={() => handleApprove(doc)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-[#051B11] cursor-pointer"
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
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-400 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Indeferir
                        </button>
                      )}
                    </div>
                  </div>

                  {rejectingId === doc.id && (
                    <div className="mt-3 flex flex-col gap-2 rounded-xl border border-rose-500/30 bg-[var(--bg-surface)] p-3 sm:flex-row">
                      <input
                        type="text"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        placeholder="Motivo da pendência para enviar ao aluno..."
                        className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs focus:border-rose-400 focus:outline-none"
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
        <div className="p-4 sm:p-6">
          {showTips && (
            <div className="mb-4">
              <ComicBubble
                tail="top-left"
                text="Aqui o aluno envia PDFs, acompanha deferimentos e reenvia documentos rejeitados sem depender de e-mail manual."
              />
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-gold)]">
                  Estágio Ativo • CIEE
                </p>
                <h4 className="mt-1 font-display text-base font-bold">Lucas Mendes</h4>
                <p className="text-xs text-[var(--text-secondary)]">
                  RA 2840482311001 • DSM (Noturno)
                </p>
                <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                  <p className="font-semibold">TechNova Soluções Ltda.</p>
                  <p className="mt-0.5 text-[var(--text-muted)]">
                    Vigência: 01/03/2026 a 28/02/2027
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleStudentSubmit}
                className="rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  <FilePlus2 className="h-4 w-4 text-[var(--accent-gold)]" />
                  <span>Enviar Documento (PDF)</span>
                </div>
                <select
                  value={newDocType}
                  onChange={(e) => setNewDocType(e.target.value)}
                  className="mt-3 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs focus:border-[var(--accent-gold)] focus:outline-none"
                >
                  <option value="Termo Aditivo de Alteração de Horário">
                    Termo Aditivo de Alteração de Horário
                  </option>
                  <option value="Relatório Final (Ciclo 3)">Relatório Final (Ciclo 3)</option>
                  <option value="Pedido de Encerramento Normal">
                    Pedido de Encerramento Normal
                  </option>
                  <option value="Termo de Rescisão Antecipada">Termo de Rescisão Antecipada</option>
                </select>

                <button
                  type="submit"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-4 py-2.5 text-xs font-bold text-[#111] cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Enviar para Secretaria
                </button>
              </form>
            </div>

            <div className="lg:col-span-7">
              <h4 className="font-display text-sm font-bold">
                Meus Documentos ({studentDocs.length})
              </h4>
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
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                            : doc.status === 'Rejeitado'
                              ? 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
                              : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        }`}
                      >
                        {doc.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold">{doc.docType}</p>
                    {doc.signedPdfAttached && (
                      <p className="mt-1 inline-flex items-center gap-1 font-mono-tech text-[10px] text-emerald-600 dark:text-emerald-400">
                        <FileSignature className="h-3 w-3" />
                        PDF assinado disponível para download
                      </p>
                    )}
                    {doc.reason && (
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                        <span>{doc.reason}</span>
                        <button
                          type="button"
                          onClick={() => handleStudentResend(doc)}
                          className="rounded-lg bg-rose-500 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                        >
                          Reenviar corrigido
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
