import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { profile } from './data/profile';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { CommandPalette } from './components/CommandPalette';
import { Home } from './pages/Home';
import { Projetos } from './pages/Projetos';
import { ProjetoDetalhe } from './pages/ProjetoDetalhe';
import { DemoPage } from './pages/DemoPage';
import { Sobre } from './pages/Sobre';
import { Contato } from './pages/Contato';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppShell: React.FC = () => {
  const location = useLocation();
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    const fallbackCopy = () => {
      const el = document.createElement('textarea');
      el.value = profile.email;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(el);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(profile.email).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2400);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Subtle Architectural Grid & Noise Backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-architect-grid opacity-45" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-noise" />

      <ScrollProgress />
      <ScrollToTop />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="w-full min-w-0 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={<Home onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />}
              />
              <Route path="/projetos" element={<Projetos />} />
              <Route path="/projetos/:slug" element={<ProjetoDetalhe />} />
              <Route path="/projetos/:slug/demo" element={<DemoPage />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route
                path="/contato"
                element={<Contato onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />}
              />
              <Route
                path="*"
                element={<Home onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />}
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <MobileBottomNav />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
      />

      {/* Global Copy Toast */}
      <AnimatePresence>
        {emailCopied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed right-4 bottom-24 left-4 z-[90] flex items-center justify-center gap-2.5 rounded-2xl border border-emerald-500/35 bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium shadow-2xl md:right-5 md:bottom-5 md:left-auto"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>
              E-mail <strong className="font-mono-tech">{profile.email}</strong> copiado!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
