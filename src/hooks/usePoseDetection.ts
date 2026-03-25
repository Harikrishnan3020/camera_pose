import { useState, useRef, useCallback, useEffect } from 'react';
import type { PoseDetector, Pose } from '@tensorflow-models/pose-detection';

export interface PoseFeedback {
  status: 'perfect' | 'warning' | 'direction';
  message: string;
  icon: '✔' | '⚠' | '➡';
  score: number;
  partScores: {
    head: number;
    hands: number;
    legs: number;
  };
}

interface NormalizedKeypoint {
  name?: string;
  x: number;
  y: number;
  score?: number;
}

function analyzePoseDetailed(keypoints: NormalizedKeypoint[]): PoseFeedback {
  const get = (name: string) => keypoints.find(k => k.name === name);

  const ls = get('left_shoulder');
  const rs = get('right_shoulder');
  const lh = get('left_hip');
  const rh = get('right_hip');
  const le = get('left_eye');
  const re = get('right_eye');
  const lw = get('left_wrist');
  const rw = get('right_wrist');
  const lk = get('left_knee');
  const rk = get('right_knee');
  const nose = get('nose');

  // Check visibility (Confidence)
  const essentialJoints = [ls, rs, lh, rh, nose];
  const visibilityScore = essentialJoints.filter(k => k && (k.score ?? 0) > 0.4).length / essentialJoints.length;

  if (visibilityScore < 0.8) {
    return { status: 'direction', message: 'Step back to fit full body', icon: '➡', score: 20, partScores: { head: 20, hands: 20, legs: 20 } };
  }

  // 1. Head Score
  let headScore = 100;
  let hMessages: string[] = [];
  if (le && re) {
    const hDiff = Math.abs(le.y - re.y);
    if (hDiff > 0.04) {
      headScore -= 20;
      hMessages.push('Level your head');
    }
  }

  // 2. Hands/Shoulders Score
  let handScore = 100;
  if (ls && rs) {
    const sDiff = Math.abs(ls.y - rs.y);
    if (sDiff > 0.06) {
      handScore -= 20;
      hMessages.push('Relax and level your shoulders');
    }
  }
  if (lw && rw && ls && rs) {
    const stiff = Math.abs(lw.y - ls.y) < 0.05 && Math.abs(rw.y - rs.y) < 0.05;
    if (stiff) {
      handScore -= 10;
      hMessages.push('Relax your arms slightly');
    }
  }

  // 3. Legs Score
  let legScore = 100;
  if (lk && rk && lh && rh) {
    const kneesStiff = Math.abs(lk.y - rk.y) < 0.05;
    if (kneesStiff) {
      legScore -= 10;
      hMessages.push('Bend one knee for a more natural look');
    }
  }

  const finalScore = Math.floor((headScore + handScore + legScore) / 3);

  if (finalScore >= 85) {
    return { status: 'perfect', message: 'Perfect posture! 📸', icon: '✔', score: finalScore, partScores: { head: headScore, hands: handScore, legs: legScore } };
  } else {
    return { status: 'warning', message: hMessages[0] || 'Adjust your pose', icon: '⚠', score: finalScore, partScores: { head: headScore, hands: handScore, legs: legScore } };
  }
}

export function usePoseDetection(
  videoRef: React.RefObject<HTMLVideoElement>,
  cameraActive: boolean,
  isPaused: boolean = false
) {
  const [feedback, setFeedback] = useState<PoseFeedback | null>(null);
  const [currentPose, setCurrentPose] = useState<Pose | null>(null);
  const [isReady, setIsReady] = useState(false);
  const detectorRef = useRef<PoseDetector | null>(null);
  const lastProcessedRef = useRef<number>(0);

  useEffect(() => {
    let cancelled = false;
    async function loadDetector() {
      if (!cameraActive) return;
      try {
        const poseDetection = await import('@tensorflow-models/pose-detection');
        const tf = await import('@tensorflow/tfjs');
        await tf.ready();

        const detector = await poseDetection.createDetector(
          poseDetection.SupportedModels.MoveNet,
          { modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING }
        );

        if (!cancelled) {
          detectorRef.current = detector;
          setIsReady(true);
        }
      } catch (err) {
        console.error("Pose Detector fail", err);
      }
    }
    loadDetector();
    return () => { cancelled = true; };
  }, [cameraActive]);

  const detect = useCallback(async (now: number) => {
    if (!detectorRef.current || !videoRef.current || isPaused) return;
    if (videoRef.current.readyState < 2) return;

    if (now - lastProcessedRef.current < 150) return;
    lastProcessedRef.current = now;

    try {
      const poses = await detectorRef.current.estimatePoses(videoRef.current);
      if (poses.length > 0) {
        const p = poses[0];
        setCurrentPose(p);
        
        const video = videoRef.current;
        const normalized: NormalizedKeypoint[] = p.keypoints.map(k => ({
          name: k.name,
          score: k.score,
          x: k.x / (video.videoWidth || 1),
          y: k.y / (video.videoHeight || 1),
        }));
        
        setFeedback(analyzePoseDetailed(normalized));
      } else {
        setFeedback(null);
        setCurrentPose(null);
      }
    } catch {
       // SILENTLY IGNORE
    }
  }, [videoRef, isPaused]);

  useEffect(() => {
    if (!isReady || !cameraActive || isPaused) return;
    let frameId: number;
    const loop = (ts: number) => {
      frameId = requestAnimationFrame(loop);
      detect(ts);
    };
    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [isReady, cameraActive, isPaused, detect]);

  return { feedback, currentPose, isReady };
}
