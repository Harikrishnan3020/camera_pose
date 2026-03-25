import { useState, useRef, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SwitchCamera, Camera, WifiOff, ShieldOff } from 'lucide-react';
import { toast } from 'sonner';

import { poses, Scene, Vibe } from '@/data/poses';
import { useCamera, FacingMode } from '@/hooks/useCamera';
import { useSceneDetection } from '@/hooks/useSceneDetection';
import { usePoseDetection } from '@/hooks/usePoseDetection';

import SceneBadge from './SceneBadge';
import PoseCard from './PoseCard';
import FeedbackBubble from './FeedbackBubble';
import CapturePreview from './CapturePreview';
import StickFigureOverlay from './StickFigureOverlay';
import { LayoutGrid, Download, X } from 'lucide-react';

const scenes: Scene[] = ['indoor', 'outdoor', 'nature', 'street'];

export default function CameraScreen() {
  const [facingMode, setFacingMode] = useState<FacingMode>('environment');
  const [manualScene, setManualScene] = useState<Scene | null>(null);
  const [selectedPoseIndex, setSelectedPoseIndex] = useState(0);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [gallery, setGallery] = useState<{ url: string; score: number }[]>([]);
  const [showGallery, setShowGallery] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [autoCaptureEnabled, setAutoCaptureEnabled] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Camera
  const { videoRef, state: camState } = useCamera(facingMode);

  // Scene detection
  const sceneResult = useSceneDetection(videoRef, camState.isActive, !!capturedImage || showGallery);
  
  // Confident scene or fallback
  const isConfident = sceneResult && sceneResult.confidence > 0.6;
  const activeScene: Scene = manualScene ?? (isConfident ? sceneResult.scene : 'outdoor');
  const activeVibe: Vibe | null = isConfident ? sceneResult.vibe : null;
  
  const currentPoses = poses[activeScene];
  const safeIndex = Math.min(selectedPoseIndex, currentPoses.length - 1);
  const selectedPose = currentPoses[safeIndex];

  // Pose detection
  const { feedback, currentPose } = usePoseDetection(videoRef, camState.isActive, !!capturedImage || showGallery);

  // Auto-capture logic
  useEffect(() => {
    if (autoCaptureEnabled && feedback?.status === 'perfect' && !capturedImage && !countdown) {
      setCountdown(3);
    }
    if (feedback?.status !== 'perfect' && countdown !== null) {
      setCountdown(null);
    }
  }, [autoCaptureEnabled, feedback?.status, capturedImage, countdown]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      capture();
      setCountdown(null);
      return;
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Switch camera
  const switchCamera = useCallback(() => {
    setFacingMode(prev => (prev === 'user' ? 'environment' : 'user'));
    setSelectedPoseIndex(0);
  }, []);

  // Update selected pose when scene changes automatically
  useEffect(() => {
    setSelectedPoseIndex(0);
    if (!manualScene && sceneResult) {
      toast.info(`New scene detected: ${activeScene}`, {
        duration: 2000,
        icon: '🔍',
      });
    }
  }, [activeScene, manualScene, sceneResult]);

  // Capture
  const capture = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);
    setCapturedImage(canvas.toDataURL('image/jpeg', 0.95));
  }, [videoRef, facingMode]);

  const saveImage = useCallback(() => {
    if (!capturedImage) return;
    const score = feedback?.score ?? 0;
    setGallery(prev => [...prev, { url: capturedImage, score }].sort((a,b) => b.score - a.score));
    
    // Also trigger download
    const a = document.createElement('a');
    a.href = capturedImage;
    a.download = `pose-perfect-${Date.now()}.jpg`;
    a.click();
    
    toast.success('Saved to gallery & downloads! 🎉');
    setCapturedImage(null);
  }, [capturedImage, feedback]);

  const deleteFromGallery = (idx: number) => {
    setGallery(prev => prev.filter((_, i) => i !== idx));
  };

  // Capture preview
  if (capturedImage) {
    return (
      <AnimatePresence>
        <CapturePreview
          imageUrl={capturedImage}
          poseScore={feedback?.score ?? 85}
          partScores={feedback?.partScores}
          onRetake={() => setCapturedImage(null)}
          onSave={saveImage}
        />
      </AnimatePresence>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#0B0B0F] flex flex-col overflow-hidden">
      {/* ─── Camera area ─── */}
      <div className="relative flex-1 overflow-hidden">
        {/* Video */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Camera loading / error states */}
        <AnimatePresence>
          {camState.isLoading && (
            <motion.div
              key="loading"
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0B0F] gap-4 z-30"
              initial={{ opacity: 1 }} exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-16 h-16 rounded-2xl border-2 border-blue-500/40 flex items-center justify-center"
                animate={{ borderColor: ['rgba(59,130,246,0.4)', 'rgba(139,92,246,0.4)', 'rgba(59,130,246,0.4)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Camera className="w-7 h-7 text-blue-400 animate-pulse" />
              </motion.div>
              <p className="text-white/50 text-sm font-medium">Starting Camera...</p>
            </motion.div>
          )}
          {camState.error === 'permission' && (
            <motion.div key="perm" className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0B0F] gap-4 z-30 px-8 text-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ShieldOff className="w-12 h-12 text-red-400/70" />
              <p className="text-white/70 font-semibold">Camera Access Denied</p>
              <p className="text-white/35 text-sm">Please allow camera access in your browser settings to use Pose Perfect.</p>
            </motion.div>
          )}
          {camState.error === 'unsupported' && (
            <motion.div key="unsup" className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0B0F] gap-4 z-30 px-8 text-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <WifiOff className="w-12 h-12 text-orange-400/70" />
              <p className="text-white/70 font-semibold">Camera Not Supported</p>
              <p className="text-white/35 text-sm">Your browser or device doesn't support camera access.</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top gradient overlay */}
        <div
          className="absolute top-0 inset-x-0 h-48 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 100%)' }}
        />

        {/* Bottom gradient overlay */}
        <div
          className="absolute bottom-0 inset-x-0 h-56 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}
        />

        {/* ── Dynamic Stick Figure ── */}
        {camState.isActive && currentPose && (
          <StickFigureOverlay 
            keypoints={currentPose.keypoints}
            videoWidth={videoRef.current?.videoWidth || 1}
            videoHeight={videoRef.current?.videoHeight || 1}
            mirror={facingMode === 'user'}
            opacity={0.4}
          />
        )}

        {/* ── Framing guide ── */}
        {camState.isActive && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <motion.div
              className="w-[58%] h-[74%] rounded-[3rem]"
              animate={{ opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                border: '1px solid rgba(255,255,255,0.15)',
                boxShadow: '0 0 40px rgba(59,130,246,0.05)',
              }}
            >
              <div className="absolute inset-x-0 bottom-1/2 w-full h-[1px] bg-white/05" />
              <div className="absolute inset-y-0 left-1/2 w-[1px] h-full bg-white/05" />
            </motion.div>
          </div>
        )}

        {/* ── Reference image (top right) ── */}
        <AnimatePresence>
          {camState.isActive && selectedPose && (
            <motion.div
              key={selectedPose.id}
              className="absolute right-4 z-20"
              style={{ top: 'calc(env(safe-area-inset-top, 0px) + 90px)' }}
              initial={{ opacity: 0, x: 20, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.85 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="w-[110px] h-[160px] rounded-2xl overflow-hidden relative shadow-2xl"
                style={{
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 12px 48px rgba(0,0,0,0.6)',
                }}
              >
                <img
                  src={selectedPose.imageUrl}
                  alt={selectedPose.name}
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Floating Indicator */}
                <div className="absolute top-2 left-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-500/80 backdrop-blur-md">
                   <div className="w-1 h-1 rounded-full bg-white animate-pulse" />
                   <p className="text-[7px] text-white font-bold tracking-widest uppercase">Target</p>
                </div>

                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent px-2 py-2">
                  <p className="text-[9px] text-white/90 font-bold tracking-tight line-clamp-1">
                    {selectedPose.name}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Top bar ── */}
        <div className="absolute top-0 left-0 right-0 z-20 pt-14 px-4 pb-3 flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-white text-base font-bold tracking-tight drop-shadow-lg">AI Pose Guide</h1>
            <AnimatePresence mode="wait">
              {sceneResult && isConfident ? (
                <SceneBadge
                  key={`${activeScene}-${activeVibe}`}
                  scene={activeScene}
                  vibe={activeVibe || 'calm'}
                  confidence={sceneResult.confidence}
                />
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="px-3 py-1.5 rounded-full bg-black/40 border border-white/10 text-[9px] font-bold text-white/50 uppercase tracking-widest"
                >
                  Locating Environment...
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Switch camera */}
          <motion.button
            onClick={switchCamera}
            whileTap={{ scale: 0.88 }}
            className="w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-xl"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <SwitchCamera className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* ── Feedback bubble ── */}
        <AnimatePresence mode="wait">
          {camState.isActive && feedback && (
            <div className="absolute top-[38%] left-0 right-0 z-20 flex justify-center pointer-events-none">
              <FeedbackBubble key={feedback.message} feedback={feedback} />
            </div>
          )}
        </AnimatePresence>

        {/* ── Auto Capture Indicator ── */}
        {autoCaptureEnabled && !countdown && (
          <div className="absolute bottom-[240px] left-1/2 -translate-x-1/2 z-20">
             <div className="px-3 py-1 bg-blue-500/20 backdrop-blur-md rounded-full border border-blue-500/30">
                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Auto Capture Ready</p>
             </div>
          </div>
        )}

        {/* ── Countdown ── */}
        <AnimatePresence>
          {countdown !== null && (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 1 }}
              exit={{ scale: 3, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none"
            >
              <h1 className="text-8xl font-black text-white drop-shadow-[0_0_30px_rgba(59,130,246,0.8)]">
                {countdown || '📸'}
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scene switcher pills */}
        {camState.isActive && (
          <div className="absolute bottom-[225px] left-0 right-0 z-20 px-6 flex justify-center">
            <div
              className="flex gap-1 p-1 rounded-2xl backdrop-blur-3xl"
              style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <button 
                onClick={() => setManualScene(null)}
                className={`px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${!manualScene ? 'bg-white/20 text-white' : 'text-white/40'}`}
              >
                Auto
              </button>
              <div className="w-[1px] bg-white/10 mx-1" />
              {scenes.map(sc => (
                <button
                  key={sc}
                  onClick={() => { setManualScene(sc); setSelectedPoseIndex(0); }}
                  className={`px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                    manualScene === sc
                      ? 'bg-blue-500/40 text-white'
                      : 'text-white/30'
                  }`}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ─── Bottom panel ─── */}
      <motion.div
        className="z-20 backdrop-blur-2xl rounded-t-[28px] px-5 pt-4 pb-10"
        style={{
          background: 'rgba(11,11,15,0.82)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderBottom: 'none',
        }}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Drag handle */}
        <div className="w-10 h-1 rounded-full bg-white/15 mx-auto mb-4" />

        {/* Pose cards */}
        <div className="flex gap-3 overflow-x-auto pb-4 scroll-smooth" style={{ scrollbarWidth: 'none' }}>
          <AnimatePresence mode="popLayout">
            {currentPoses.map((pose, i) => (
              <motion.div
                key={`${activeScene}-${pose.id}`}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <PoseCard
                  pose={pose}
                  isSelected={i === safeIndex}
                  onSelect={() => setSelectedPoseIndex(i)}
                  index={i}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Capture row */}
        <div className="flex items-center justify-between gap-8 pt-4">
          {/* Gallery button */}
          <button
            onClick={() => setShowGallery(true)}
            className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group active:scale-90 transition-transform"
          >
            {gallery.length > 0 ? (
              <img src={gallery[0].url} className="w-full h-full object-cover opacity-60 group-hover:opacity-100" />
            ) : (
              <LayoutGrid className="w-5 h-5 text-white/40" />
            )}
            {gallery.length > 0 && <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-500" />}
          </button>

          {/* Capture button */}
          <div className="relative flex items-center justify-center">
             <motion.button
              onClick={capture}
              whileTap={{ scale: 0.9 }}
              className="relative z-10"
              aria-label="Capture photo"
            >
              <div
                className="w-[76px] h-[76px] rounded-full flex items-center justify-center bg-white shadow-2xl"
              >
                <div className="w-[62px] h-[62px] rounded-full bg-white border-[3px] border-[#0B0B0F]" />
              </div>
            </motion.button>
            <motion.div
              className="absolute inset-[-12px] rounded-full border border-white/10"
              animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>

          {/* Auto Toggle button */}
          <button
            onClick={() => setAutoCaptureEnabled(!autoCaptureEnabled)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all active:scale-90 ${
              autoCaptureEnabled 
                ? 'bg-blue-500/20 border-blue-500/40 text-blue-400' 
                : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
            }`}
          >
            <Camera className="w-5 h-5" />
            <div className={`absolute -top-1 -right-1 px-1.5 py-0.5 rounded text-[7px] font-black uppercase ${autoCaptureEnabled ? 'bg-blue-500 text-white' : 'bg-white/20 text-white/40'}`}>
              Auto
            </div>
          </button>
        </div>
      </motion.div>

      {/* ── Gallery Overlay ── */}
      <AnimatePresence>
        {showGallery && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 z-[100] bg-[#0B0B0F] p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-8 pt-8">
               <div>
                 <h2 className="text-2xl font-black text-white">Your Best Shots</h2>
                 <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">Session Collection</p>
               </div>
               <button 
                  onClick={() => setShowGallery(false)}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
               >
                 <X className="w-5 h-5 text-white" />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-4 pb-20">
              {gallery.length === 0 && (
                <div className="col-span-2 py-20 text-center opacity-30">
                  <Camera className="w-12 h-12 mx-auto mb-4" />
                  <p className="font-bold">No shots yet</p>
                </div>
              )}
              {gallery.map((item, idx) => (
                <motion.div 
                  key={idx}
                  layoutId={`gallery-${idx}`}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-white/5 group"
                >
                  <img src={item.url} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10">
                    <p className="text-[10px] font-black text-blue-400">{item.score}</p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-black to-transparent flex gap-2">
                    <button 
                      onClick={() => deleteFromGallery(idx)}
                      className="flex-1 py-2 bg-red-500/20 text-red-400 rounded-lg text-[9px] font-bold uppercase"
                    >
                      Delete
                    </button>
                    <a 
                      href={item.url} 
                      download={`best-shot-${idx}.jpg`} 
                      className="flex-1 py-2 bg-blue-500/80 text-white rounded-lg text-[9px] font-bold uppercase text-center"
                    >
                      Save
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
