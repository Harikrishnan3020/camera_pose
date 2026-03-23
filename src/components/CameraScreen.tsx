import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Camera, SwitchCamera, X } from 'lucide-react';
import { Scene, poses } from '@/data/poses';
import SceneBadge from '@/components/SceneBadge';
import PoseCard from '@/components/PoseCard';
import StickFigureOverlay from '@/components/StickFigureOverlay';
import CapturePreview from '@/components/CapturePreview';
import { toast } from 'sonner';

const scenes: Scene[] = ['indoor', 'outdoor', 'nature', 'street'];

const CameraScreen: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [scene, setScene] = useState<Scene>('nature');
  const [selectedPoseIndex, setSelectedPoseIndex] = useState(0);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const streamRef = useRef<MediaStream | null>(null);

  const currentPoses = poses[scene];
  const selectedPose = currentPoses[selectedPoseIndex];

  const startCamera = useCallback(async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 1080 }, height: { ideal: 1920 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch {
      setCameraActive(false);
    }
  }, [facingMode]);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop());
    };
  }, [startCamera]);

  // Simulate scene cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setScene(prev => {
        const idx = scenes.indexOf(prev);
        return scenes[(idx + 1) % scenes.length];
      });
      setSelectedPoseIndex(0);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Hide hint after 4s
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 4000);
    return () => clearTimeout(t);
  }, []);

  const switchCamera = () => {
    setFacingMode(prev => (prev === 'user' ? 'environment' : 'user'));
  };

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      setCapturedImage(dataUrl);
    }
  };

  const saveImage = () => {
    if (capturedImage) {
      const link = document.createElement('a');
      link.href = capturedImage;
      link.download = `ai-pose-guide-${Date.now()}.jpg`;
      link.click();
      toast.success('Photo saved!');
      setCapturedImage(null);
    }
  };

  if (capturedImage) {
    return (
      <CapturePreview
        imageUrl={capturedImage}
        onClose={() => setCapturedImage(null)}
        onSave={saveImage}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-background overflow-hidden flex flex-col">
      {/* Camera feed */}
      <div className="relative flex-1">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Simulated camera bg when no camera */}
        {!cameraActive && (
          <div className="absolute inset-0 bg-gradient-to-b from-secondary to-background flex items-center justify-center">
            <Camera className="w-16 h-16 text-muted-foreground animate-pulse-soft" />
          </div>
        )}

        {/* Full body framing guide */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="framing-guide w-[55%] h-[75%] animate-pulse-soft" />
        </div>

        {/* Stick figure overlay */}
        {selectedPose && <StickFigureOverlay pose={selectedPose} />}

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-4 pt-12 flex items-start justify-between z-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-foreground text-lg font-bold tracking-tight">AI Pose Guide</h1>
            <SceneBadge scene={scene} />
          </div>
          <button
            onClick={switchCamera}
            className="glass-panel p-2.5 rounded-full transition-all duration-200 active:scale-95"
          >
            <SwitchCamera className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Spacing hint */}
        {showHint && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-panel px-4 py-2 rounded-full animate-fade-in z-10">
            <p className="text-xs text-foreground font-medium">Move back to fit full body</p>
          </div>
        )}

        {/* Alignment hint */}
        <div className="absolute bottom-[220px] left-1/2 -translate-x-1/2 z-10">
          <p className="text-[10px] text-muted-foreground font-medium tracking-wide uppercase">
            Align your body with the outline
          </p>
        </div>
      </div>

      {/* Bottom panel */}
      <div className="glass-panel rounded-t-3xl p-4 pb-8 z-20 animate-slide-up">
        {/* Pose cards horizontal scroll */}
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {currentPoses.map((pose, i) => (
            <PoseCard
              key={pose.id}
              pose={pose}
              isSelected={i === selectedPoseIndex}
              onSelect={() => setSelectedPoseIndex(i)}
              index={i}
            />
          ))}
        </div>

        {/* Capture row */}
        <div className="flex items-center justify-center gap-6 pt-2">
          <button
            onClick={capture}
            className="capture-btn w-16 h-16 flex items-center justify-center"
            aria-label="Capture photo"
          >
            <div className="w-[52px] h-[52px] rounded-full border-[3px] border-background" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraScreen;
