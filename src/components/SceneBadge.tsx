import { motion } from 'framer-motion';
import { Scene, Vibe, sceneEmojis, sceneLabels, sceneColors } from '@/data/poses';

interface SceneBadgeProps {
  scene: Scene;
  vibe: Vibe;
  confidence?: number;
}

export default function SceneBadge({ scene, vibe, confidence }: SceneBadgeProps) {
  const color = sceneColors[scene];
  const pct = confidence ? Math.round(confidence * 100) : null;

  return (
    <motion.div
      key={`${scene}-${vibe}`}
      initial={{ opacity: 0, x: -10, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 10, scale: 0.95 }}
      className="flex items-center gap-2 p-1 pr-3 rounded-full overflow-hidden shadow-lg backdrop-blur-3xl"
      style={{
        background: 'rgba(0,0,0,0.4)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <div 
        className="px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter"
        style={{
          background: color,
          color: '#000',
        }}
      >
        {scene}
      </div>
      
      <div className="flex flex-col">
        <p className="text-[10px] font-black text-white/90 uppercase leading-none mt-0.5">
           {vibe} Vibe
        </p>
        {pct && (
          <p className="text-[7.5px] font-bold text-white/40 uppercase tracking-widest mt-0.5">
            Confidence: {pct}%
          </p>
        )}
      </div>
    </motion.div>
  );
}
