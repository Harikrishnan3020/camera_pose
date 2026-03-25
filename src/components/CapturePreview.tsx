import { motion } from 'framer-motion';
import { Download, RotateCcw, Star, CheckCircle2 } from 'lucide-react';

interface PartScore {
  head: number;
  hands: number;
  legs: number;
}

interface CapturePreviewProps {
  imageUrl: string;
  poseScore?: number;
  partScores?: PartScore;
  onRetake: () => void;
  onSave: () => void;
}

export default function CapturePreview({ imageUrl, poseScore = 85, partScores = { head: 85, hands: 85, legs: 85 }, onRetake, onSave }: CapturePreviewProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#0B0B0F] flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Image Area */}
      <div className="flex-1 relative overflow-hidden">
        <motion.img
          src={imageUrl}
          alt="Captured"
          className="w-full h-full object-cover"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Pose Score Badge & Detail Table */}
        <motion.div
          className="absolute top-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 w-full px-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* Main Score */}
          <div
            className="flex items-center gap-3 px-8 py-4 rounded-3xl backdrop-blur-3xl font-black shadow-2xl"
            style={{
              background: 'rgba(0,0,0,0.7)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            <Star className="w-6 h-6 text-yellow-400" fill="#facc15" />
            <span className="text-white text-lg">POSE SCORE:</span>
            <span
              className="text-4xl"
              style={{
                color: poseScore >= 85 ? '#4ade80' : poseScore >= 70 ? '#fbbf24' : '#f87171',
              }}
            >
              {poseScore}/100
            </span>
          </div>

          {/* Sub-scores */}
          <div className="flex gap-2 w-full max-w-[340px]">
             {[
               { label: 'Head', score: partScores.head },
               { label: 'Hands', score: partScores.hands },
               { label: 'Legs', score: partScores.legs },
             ].map((part) => (
                <div key={part.label} 
                  className="flex-1 p-2.5 rounded-2xl bg-black/50 backdrop-blur-2xl border border-white/05 backdrop-blur-3xl text-center"
                >
                   <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-1">{part.label}</p>
                   <p className="font-bold text-sm" style={{ color: part.score >= 80 ? '#4ade80' : '#fbbf24' }}>
                      {part.score}
                   </p>
                </div>
             ))}
          </div>

          {/* Final Feedback */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-black/60 shadow-2xl backdrop-blur-2xl px-6 py-4 rounded-3xl border border-white/10 max-w-[340px] text-center"
          >
             <p className="text-white font-bold text-sm mb-1 uppercase tracking-tight">Expert Analysis</p>
             <p className="text-white/60 font-medium text-xs leading-relaxed italic">
                {poseScore >= 90 
                  ? "Flawless posture and framing. You have the eye of a pro photographer! 🌟" 
                  : poseScore >= 75 
                  ? "Great job! A tiny more alignment would make it perfect. 🔥"
                  : "Good effort! Try following the guide lines more closely. 📸"}
             </p>
          </motion.div>
        </motion.div>

        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-48 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #0B0B0F 20%, transparent 100%)' }}
        />
      </div>

      {/* Action buttons */}
      <motion.div
        className="px-6 pb-14 pt-4 flex items-center gap-4 bg-[#0B0B0F]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          onClick={onRetake}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white/40 text-[11px] uppercase tracking-widest active:scale-95 transition-all"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Retake
        </button>
        <button
          onClick={onSave}
          className="flex-[2] flex items-center justify-center gap-2 py-4 rounded-2xl font-black text-white text-[11px] uppercase tracking-widest active:scale-95 transition-all shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          }}
        >
          <CheckCircle2 className="w-4 h-4" />
          Save masterpiece
        </button>
      </motion.div>
    </motion.div>
  );
}
