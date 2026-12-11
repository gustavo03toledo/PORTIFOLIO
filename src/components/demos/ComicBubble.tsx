import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

interface ComicBubbleProps {
  text: string;
  tail?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export const ComicBubble: React.FC<ComicBubbleProps> = ({
  text,
  tail = 'top-left',
  className = '',
}) => {
  const isTop = tail.startsWith('top');
  const isLeft = tail.endsWith('left');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: isTop ? -4 : 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`relative inline-flex max-w-full items-start gap-2 rounded-2xl border-2 border-[var(--text-primary)]/75 bg-[var(--bg-surface)] px-3.5 py-2 text-[11.5px] leading-snug text-[var(--text-primary)] shadow-[3px_3px_0px_var(--accent-gold)] ${className}`}
    >
      {/* Speech-bubble tail */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute h-2.5 w-2.5 rotate-45 border-[var(--text-primary)]/75 bg-[var(--bg-surface)] ${
          isTop
            ? '-top-[7px] border-t-2 border-l-2'
            : '-bottom-[7px] border-r-2 border-b-2'
        } ${isLeft ? 'left-5' : 'right-5'}`}
      />
      <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" />
      <span className="font-medium">{text}</span>
    </motion.div>
  );
};
