import { motion } from 'framer-motion';
import type { PoseFeedback } from '@/hooks/usePoseDetection';

interface FeedbackBubbleProps {
  feedback: PoseFeedback;
}

const statusStyles = {
  perfect: {
    bg: 'rgba(34,197,94,0.15)',
    border: 'rgba(34,197,94,0.35)',
    color: '#4ade80',
    glow: 'rgba(34,197,94,0.25)',
  },
  warning: {
    bg: 'rgba(251,191,36,0.15)',
    border: 'rgba(251,191,36,0.35)',
    color: '#fbbf24',
    glow: 'rgba(251,191,36,0.2)',
  },
  direction: {
    bg: 'rgba(96,165,250,0.15)',
    border: 'rgba(96,165,250,0.35)',
    color: '#60a5fa',
    glow: 'rgba(96,165,250,0.2)',
  },
};

export default function FeedbackBubble({ feedback }: FeedbackBubbleProps) {
  const style = statusStyles[feedback.status];

  return (
    <motion.div
      key={feedback.message}
      initial={{ opacity: 0, y: -12, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md"
      style={{
        background: style.bg,
        border: `1px solid ${style.border}`,
        color: style.color,
        boxShadow: `0 4px 24px ${style.glow}`,
      }}
    >
      <span className="text-base">{feedback.icon}</span>
      <span>{feedback.message}</span>
    </motion.div>
  );
}
