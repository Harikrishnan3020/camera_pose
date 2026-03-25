import { useState, useRef, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SwitchCamera, Camera, WifiOff, ShieldOff, LayoutGrid, Download, X, CheckCircle2 } from 'lucide-react';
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
  const { videoRef, state: camState } = useCamera(facingMode);
  const sceneResult = useSceneDetection(videoRef, camState.isActive, !!capturedImage || showGallery);
  
  const isConfident = (sceneResult && sceneResult.confidence > 0.6) || manualScene !== null;
  const activeScene: Scene = manualScene ?? (sceneResult && sceneResult.confidence > 0.6 ? sceneResult.scene : 'outdoor');
  const activeVibe: Vibe | null = (sceneResult && sceneResult.confidence > 0.6) ? sceneResult.vibe : null;
  
  const currentPoses = isConfident ? poses[activeScene] : [];
  const safeIndex = Math.min(selectedPoseIndex, (currentPoses.length || 1) - 1);
  const selectedPose = currentPoses[safeIndex] || null;

  const { feedback, currentPose } = usePoseDetection(videoRef, camState.isActive, !!capturedImage || showGallery);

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

  const switchCamera = useCallback(() => {
    setFacingMode(prev => (prev === 'user' ? 'environment' : 'user'));
    setSelectedPoseIndex(0);
  }, []);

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
    
    const a = document.createElement('a');
    a.href = capturedImage;
    a.download = `pose-perfect-${Date.now()}.jpg`;
    a.click();
    
    toast.success('Saved to gallery! 🎉');
    setCapturedImage(null);
  }, [capturedImage, feedback]);

  const deleteFromGallery = (idx: number) => {
    setGallery(prev => prev.filter((_, i) => i !== idx));
  };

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
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* ─── FULL SCREEN VIDEO ─── */}
      <video
        ref={videoRef}
        autoPlay playsInline muted
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* ─── AI OVERLAYS ─── */}
      <div className="relative z-10 w-full h-full flex flex-col pointer-events-none">
        {/* Top bar */}
        <div className="pt-14 px-5 flex items-start justify-between pointer-events-auto">
          <div className="flex flex-col gap-2">
            <h1 className="text-white text-base font-black tracking-tight drop-shadow-2xl">POSE PERFECT</h1>
            <AnimatePresence mode="wait">
              {isConfident ? (
                <SceneBadge key={activeScene} scene={activeScene} vibe={activeVibe || 'calm'} confidence={sceneResult?.confidence} />
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-3 py-1.5 rounded-full bg-black/40 border border-white/10 text-[9px] font-bold text-white/50 uppercase tracking-widest backdrop-blur-md">
                  Analyzing Environment...
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <motion.button onClick={switchCamera} whileTap={{ scale: 0.9 }} className="w-12 h-12 rounded-full flex items-center justify-center bg-black/20 backdrop-blur-xl border border-white/10">
            <SwitchCamera className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* Framing Guide */}
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <div className="w-[60%] h-[75%] rounded-[3rem] border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.5)]" />
        </div>

        {/* Reference Pose (Top Right) */}
        <AnimatePresence>
          {isConfident && selectedPose && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="absolute right-5 top-32 pointer-events-auto">
              <div className="w-24 h-36 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl relative">
                <img src={selectedPose.imageUrl} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 inset-x-0 bg-black/60 p-1.5 text-center">
                   <p className="text-[7px] text-white font-black uppercase tracking-tighter truncate">{selectedPose.name}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feedback & Stick Figure */}
        {currentPose && (
          <StickFigureOverlay keypoints={currentPose.keypoints} videoWidth={videoRef.current?.videoWidth || 1} videoHeight={videoRef.current?.videoHeight || 1} mirror={facingMode === 'user'} opacity={0.3} />
        )}
        <div className="absolute top-[40%] left-0 right-0 flex justify-center">
           {feedback && <FeedbackBubble feedback={feedback} />}
        </div>

        {/* Countdown */}
        <AnimatePresence>
          {countdown !== null && (
            <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1.2, opacity: 1 }} exit={{ scale: 2, opacity: 0 }} className="absolute inset-0 flex items-center justify-center z-50">
              <h2 className="text-9xl font-black text-white drop-shadow-2xl">{countdown || '📸'}</h2>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTOM CONTROLS */}
        <div className="mt-auto px-5 pb-12 pointer-events-auto flex flex-col gap-6">
          {/* Pose Selector */}
          <AnimatePresence>
            {isConfident && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {currentPoses.map((pose, i) => (
                  <PoseCard key={pose.id} pose={pose} isSelected={i === safeIndex} onSelect={() => setSelectedPoseIndex(i)} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Capture Row */}
          <div className="flex items-center justify-between">
            <button onClick={() => setShowGallery(true)} className="w-14 h-14 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 flex items-center justify-center overflow-hidden">
               {gallery.length > 0 ? <img src={gallery[0].url} className="w-full h-full object-cover" /> : <LayoutGrid className="w-6 h-6 text-white/40" />}
            </button>

            <button onClick={capture} className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-2xl active:scale-90 transition-transform">
               <div className="w-16 h-16 rounded-full border-4 border-black" />
            </button>

            <button onClick={() => setAutoCaptureEnabled(!autoCaptureEnabled)} className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all ${autoCaptureEnabled ? 'bg-blue-500/20 border-blue-500/40 text-blue-400' : 'bg-white/5 border-white/10 text-white/40'}`}>
               <Camera className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* GALLERY OVERLAY */}
      <AnimatePresence>
        {showGallery && (
          <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }} className="fixed inset-0 z-50 bg-black flex flex-col p-6">
            <div className="flex items-center justify-between mb-8 pt-6">
              <h2 className="text-2xl font-black text-white">Shots</h2>
              <button onClick={() => setShowGallery(false)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><X className="w-5 h-5 text-white" /></button>
            </div>
            <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-4 pb-10">
              {gallery.map((item, idx) => (
                <div key={idx} className="relative aspect-[3/4] rounded-xl overflow-hidden group">
                  <img src={item.url} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-blue-400 font-bold">{item.score}</div>
                  <button onClick={() => deleteFromGallery(idx)} className="absolute bottom-2 left-2 text-red-500 bg-black/40 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">Delete</button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Analysis State */}
      <AnimatePresence>
        {camState.isActive && !isConfident && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40 flex flex-col items-center justify-center gap-4 text-center px-12">
            <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center">
               <div className="w-12 h-12 rounded-full border-t-2 border-blue-400 animate-spin" />
            </div>
            <div>
              <p className="text-white font-black text-lg uppercase tracking-tight">Reading Environment</p>
              <p className="text-white/40 text-xs mt-1">Please wait while the AI analyzes the background for the best pose suggestions.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
