import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Camera, Zap } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="fixed inset-0 bg-[#0B0B0F] flex flex-col items-center justify-between overflow-hidden">
      {/* Animated radial background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -10%, hsla(210,100%,60%,0.18) 0%, transparent 65%),
            radial-gradient(ellipse 60% 40% at 80% 100%, hsla(280,80%,60%,0.12) 0%, transparent 60%)
          `,
        }}
      />

      {/* Floating grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Top bar */}
      <motion.div
        className="w-full flex items-center justify-between px-6 pt-14"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <Zap className="w-4 h-4 text-blue-400" />
          </div>
          <span className="text-white/80 text-sm font-semibold tracking-widest uppercase">Pose Perfect</span>
        </div>
        <div className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-white/40 font-medium">
          AI Powered
        </div>
      </motion.div>

      {/* Hero content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-8 -mt-8">
        {/* Icon badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative"
        >
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, hsla(210,100%,55%,0.25), hsla(280,80%,60%,0.15))',
              border: '1px solid hsla(210,100%,70%,0.2)',
              boxShadow: '0 0 60px hsla(210,100%,60%,0.15), inset 0 1px 0 hsla(255,255%,255%,0.08)',
            }}
          >
            <Camera className="w-11 h-11 text-blue-400" />
          </div>
          {/* Orbit dot */}
          <motion.div
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-2.5 h-2.5 text-white" />
          </motion.div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white">
            Turn <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #60a5fa, #a78bfa)' }}>any place</span>
            <br />into a perfect
            <br />photoshoot
          </h1>
          <p className="text-white/45 text-base leading-relaxed max-w-xs mx-auto font-medium">
            AI-powered pose guidance in real-time. Smart scene detection. Full-body coaching.
          </p>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-2"
        >
          {['🧠 AI Scene Detection', '📐 Live Pose Coaching', '📸 Smart Capture'].map(feat => (
            <div
              key={feat}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-white/60"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {feat}
            </div>
          ))}
        </motion.div>
      </div>

      {/* CTA bottom */}
      <motion.div
        className="w-full px-6 pb-14 space-y-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          onClick={onStart}
          className="w-full py-4 rounded-2xl font-bold text-white text-base relative overflow-hidden active:scale-[0.97] transition-transform"
          style={{
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            boxShadow: '0 0 40px hsla(217,91%,60%,0.4), 0 0 0 1px hsla(217,91%,60%,0.2)',
          }}
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <Camera className="w-5 h-5" />
            Start Camera
          </span>
        </button>
        <p className="text-center text-white/20 text-xs">
          Camera access required · No data stored
        </p>
      </motion.div>
    </div>
  );
}
