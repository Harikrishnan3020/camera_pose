import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Pose } from '@/data/poses';

interface PoseCardProps {
  pose: Pose;
  isSelected: boolean;
  onSelect: () => void;
  index: number;
}

export default function PoseCard({ pose, isSelected, onSelect, index }: PoseCardProps) {
  return (
    <motion.button
      onClick={onSelect}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'relative text-left min-w-[148px] max-w-[170px] flex-shrink-0 rounded-2xl transition-all duration-300 overflow-hidden',
        'border backdrop-blur-xl',
        isSelected
          ? 'border-blue-500/60 shadow-[0_0_24px_rgba(59,130,246,0.25)]'
          : 'border-white/10'
      )}
      style={{
        background: isSelected
          ? 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.1))'
          : 'rgba(255,255,255,0.05)',
      }}
    >
      {/* Reference thumbnail */}
      <div className="relative w-full h-32 overflow-hidden rounded-t-2xl">
        <img
          src={pose.imageUrl}
          alt={pose.name}
          className="w-full h-full object-cover object-top transition-transform duration-700"
          style={{ transform: isSelected ? 'scale(1.1)' : 'scale(1)' }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Quick label */}
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md border border-white/10">
          <p className="text-[8px] text-white/80 font-bold uppercase tracking-widest">Pose Guide</p>
        </div>
      </div>

      {/* Text content */}
      <div className="p-2.5">
        <p className={cn(
          'text-[11px] font-bold tracking-wide uppercase mb-1 transition-colors duration-300',
          isSelected ? 'text-blue-400' : 'text-white/50'
        )}>
          {pose.name}
        </p>
        <p className="text-[10px] leading-snug text-white/40 line-clamp-2">
          {pose.instruction}
        </p>

        {isSelected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-2 space-y-1 overflow-hidden"
          >
            {[
              { label: '👤 Head', val: pose.head },
              { label: '🖐 Hands', val: pose.hands },
              { label: '🦵 Legs', val: pose.legs },
            ].map(({ label, val }) => (
              <p key={label} className="text-[9px] text-white/35 leading-snug">
                <span className="text-blue-400/80 font-semibold">{label}:</span> {val}
              </p>
            ))}
          </motion.div>
        )}
      </div>

      {/* Active indicator dot */}
      {isSelected && (
        <motion.div
          layoutId="pose-active-dot"
          className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-400"
          style={{ boxShadow: '0 0 8px rgba(96,165,250,0.8)' }}
        />
      )}
    </motion.button>
  );
}
