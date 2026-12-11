import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ComicBubbleProps {
  visible: boolean;
  text: string;
  onDismiss?: () => void;
  position?: 'top-right' | 'bottom-right' | 'top-left';
}

export const ComicBubble: React.FC<ComicBubbleProps> = ({
  visible,
  text,
  onDismiss,
  position = 'bottom-right',
}) => {
  const posClasses =
    position === 'top-right'
      ? 'top-6 right-4 sm:top-7 sm:right-5'
      : position === 'top-left'
        ? 'top-6 left-4 sm:top-7 sm:left-5'
        : 'bottom-6 right-4 sm:bottom-7 sm:right-5';

  const isTop = position.startsWith('top');
  const isLeft = position.endsWith('left');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: isTop ? -10 : 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.86, y: isTop ? -6 : 6 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={`pointer-events-auto absolute z-30 max-w-[275px] sm:max-w-[310px] ${posClasses}`}
        >
          <div className="relative -rotate-[0.8deg] rounded-[24px] border-[2.5px] border-zinc-950 bg-white px-4 py-3 pr-8 text-[12px] font-semibold leading-snug text-zinc-950 shadow-[4px_5px_0px_rgba(9,9,11,0.92)]">
            {/* Subtle comic halftone dot corner accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 left-2.5 h-1.5 w-1.5 rounded-full bg-zinc-950/15"
            />

            <p className="relative z-10 tracking-[-0.01em]">{text}</p>

            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Fechar dica"
                className="absolute top-2 right-2 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-zinc-950/20 bg-zinc-100 text-zinc-700 transition-colors hover:bg-zinc-950 hover:text-white cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            )}

            {/* Authentic curved comic-book SVG tail */}
            {isTop ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 28 20"
                className={`pointer-events-none absolute -top-[17px] h-[18px] w-[26px] ${
                  isLeft ? 'left-7' : 'right-7 -scale-x-100'
                }`}
              >
                <path
                  d="M2 20 C 4 10, 9 4, 22 1 C 16 8, 16 14, 19 20 Z"
                  fill="#ffffff"
                  stroke="#09090b"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {/* White cover strip to merge tail cleanly into bubble interior */}
                <line x1="3" y1="19" x2="18" y2="19" stroke="#ffffff" strokeWidth="3.5" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 28 20"
                className={`pointer-events-none absolute -bottom-[17px] h-[18px] w-[26px] ${
                  isLeft ? 'left-7' : 'right-7 -scale-x-100'
                }`}
              >
                <path
                  d="M2 0 C 4 10, 9 16, 22 19 C 16 12, 16 6, 19 0 Z"
                  fill="#ffffff"
                  stroke="#09090b"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <line x1="3" y1="1" x2="18" y2="1" stroke="#ffffff" strokeWidth="3.5" />
              </svg>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
