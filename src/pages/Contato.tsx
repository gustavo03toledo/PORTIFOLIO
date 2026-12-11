import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import { SpotlightCard } from '../components/SpotlightCard';
import { MagneticButton } from '../components/MagneticButton';

interface ContatoProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const subjects = [
  'Oportunidade CLT / PJ',
  'Projeto Web / Sistema',
  'Automação & Integrações',
  'Networking / Parceria',
];

export const Contato: React.FC<ContatoProps> = ({ onCopyEmail, emailCopied }) => {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<{
    error: string;
    submitted: boolean;
    mailtoHref: string;
  }>({ error: '', submitted: false, mailtoHref: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMsg = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setStatus({
        error: 'Preencha seu nome, e-mail e mensagem para continuar.',
        submitted: false,
        mailtoHref: '',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({
        error: 'Informe um endereço de e-mail válido.',
        submitted: false,
        mailtoHref: '',
      });
      return;
    }

    const emailSubject = encodeURIComponent(`[Portfólio] ${selectedSubject} — ${trimmedName}`);
    const emailBody = encodeURIComponent(
      `Olá Gustavo,\n\nNome: ${trimmedName}\nE-mail: ${trimmedEmail}\nAssunto: ${selectedSubject}\n\nMensagem:\n${trimmedMsg}`,
    );
    const mailtoHref = `mailto:${profile.email}?subject=${emailSubject}&body=${emailBody}`;

    setStatus({ error: '', submitted: true, mailtoHref });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-22 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-gold)] md:text-xs">
          Contato Direto
        </p>
        <h1 className="mt-2.5 font-display text-[1.95rem] font-bold leading-[1.1] tracking-tight sm:mt-3 sm:text-5xl">
          Vamos tirar sua ideia{' '}
          <span className="font-serif-editorial text-[1.15em] font-normal italic text-[var(--accent-gold)]">
            do papel para a produção
          </span>
          .
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          Seja para uma vaga de desenvolvedor Full Stack, uma automação interna ou um projeto web
          sob medida, respondo diretamente por e-mail ou LinkedIn.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Left Channels */}
        <div className="space-y-4 lg:col-span-5">
          <SpotlightCard>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                  <Mail className="h-5 w-5" />
                </span>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
              <p className="mt-4 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                E-mail Principal
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block break-all font-display text-lg font-bold transition-colors hover:text-[var(--accent-gold)] sm:break-normal"
              >
                {profile.email}
              </a>
            </div>
          </SpotlightCard>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <SpotlightCard>
                <div className="flex items-center justify-between p-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                      <Linkedin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold">LinkedIn</p>
                      <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                        /in/gustavo-toledo
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-gold)]" />
                </div>
              </SpotlightCard>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <SpotlightCard>
                <div className="flex items-center justify-between p-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                      <Github className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold">GitHub</p>
                      <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                        @gustavo03toledo
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-gold)]" />
                </div>
              </SpotlightCard>
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
              <MapPin className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>{profile.location}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Disponível para atuação remota, híbrida ou presencial na Grande São Paulo.
            </p>
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="lg:col-span-7">
          <SpotlightCard className="h-full">
            <form onSubmit={handleSubmit} className="p-6 sm:p-8" noValidate>
              <h2 className="font-display text-xl font-bold">Envie uma mensagem</h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Escolha o contexto e conte rapidamente como posso ajudar.
              </p>

              {/* Subject Pills */}
              <div className="mt-5">
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Assunto
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                  {subjects.map((subj) => {
                    const active = selectedSubject === subj;
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => setSelectedSubject(subj)}
                        className={`rounded-xl px-3 py-2.5 text-center text-xs font-medium transition-colors sm:py-2 cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-gold)] text-[#111]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {subj}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Seu Nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Como prefere ser chamado"
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Seu E-mail
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="voce@empresa.com"
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Conte sobre a oportunidade, o sistema ou o desafio que deseja resolver..."
                  className="mt-2 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                />
              </div>

              {status.error && (
                <div className="mt-4 rounded-xl border border-[#A83244]/40 bg-[#A83244]/10 px-4 py-3 text-xs text-[#F28B9B]">
                  {status.error}
                </div>
              )}

              {status.submitted && (
                <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-400">
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4" />
                    Mensagem preparada com sucesso!
                  </div>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    Clique no botão abaixo para abrir seu aplicativo de e-mail com o texto já
                    preenchido para Gustavo.
                  </p>
                  <a
                    href={status.mailtoHref}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 font-semibold text-[#061A12] transition-transform hover:scale-[1.02]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Enviar agora via E-mail
                  </a>
                </div>
              )}

              <div className="mt-6">
                <MagneticButton
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-95 sm:w-auto cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Preparar Mensagem
                </MagneticButton>
              </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
};
