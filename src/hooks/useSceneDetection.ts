import { useState, useRef, useCallback, useEffect } from 'react';
import type { Scene, Vibe } from '@/data/poses';

const SCENE_MAP: Record<string, Scene> = {
  // Indoor
  'living room': 'indoor', 'bedroom': 'indoor', 'dining room': 'indoor',
  'kitchen': 'indoor', 'bathroom': 'indoor', 'home': 'indoor',
  'office': 'indoor', 'library': 'indoor', 'studio': 'indoor',
  'gym': 'indoor', 'mall': 'indoor', 'corridor': 'indoor',
  'bookcase': 'indoor', 'couch': 'indoor', 'desk': 'indoor',
  'chair': 'indoor', 'table lamp': 'indoor', 'curtain': 'indoor',
  'refrigerator': 'indoor', 'window': 'indoor', 'door': 'indoor',
  'wall': 'indoor', 'cafeteria': 'indoor', 'restaurant': 'indoor',

  // Outdoor / Street
  'street': 'street', 'road': 'street', 'sidewalk': 'street',
  'alley': 'street', 'traffic': 'street', 'pedestrian': 'street',
  'building': 'street', 'skyscraper': 'street', 'car': 'street',
  'bus': 'street', 'shop': 'street', 'market': 'street',
  'city': 'street', 'urban': 'street', 'downtown': 'street',
  'town': 'street', 'village': 'street', 'plaza': 'street',
  'parking': 'street', 'viaduct': 'street',

  // Nature
  'mountain': 'nature', 'forest': 'nature', 'tree': 'nature',
  'lake': 'nature', 'river': 'nature', 'beach': 'nature',
  'sea': 'nature', 'ocean': 'nature', 'sky': 'nature',
  'cloud': 'nature', 'garden': 'nature', 'flower': 'nature',
  'grass': 'nature', 'leaf': 'nature', 'sunlight': 'nature',
  'park': 'nature', 'valley': 'nature', 'waterfall': 'nature',
  'meadow': 'nature', 'plain': 'nature',
  'cliff': 'nature', 'rock': 'nature', 'island': 'nature',

  // Outdoor (generic)
  'sport': 'outdoor', 'playground': 'outdoor', 'field': 'outdoor',
  'stadium': 'outdoor', 'pool': 'outdoor', 'court': 'outdoor',
  'exterior': 'outdoor', 'architecture': 'outdoor', 'bridge': 'outdoor',
  'dam': 'outdoor', 'tower': 'outdoor', 'monument': 'outdoor',
  'statue': 'outdoor', 'fountain': 'outdoor',
};

// Simple vibe derivation based on scene and top labels
function deriveVibe(scene: Scene, topLabels: string[]): Vibe {
  const labelsText = topLabels.join(' ').toLowerCase();
  
  if (scene === 'indoor') {
    if (labelsText.includes('minimal') || labelsText.includes('studio') || labelsText.includes('wall')) return 'minimal';
    if (labelsText.includes('cafe') || labelsText.includes('mall') || labelsText.includes('restaurant')) return 'busy';
    return 'calm';
  }
  
  if (scene === 'nature') {
    if (labelsText.includes('park') || labelsText.includes('field')) return 'minimal';
    return 'calm';
  }
  
  if (scene === 'street' || scene === 'outdoor') {
    if (labelsText.includes('traffic') || labelsText.includes('pedestrian') || labelsText.includes('market')) return 'busy';
    if (labelsText.includes('wall') || labelsText.includes('sky')) return 'minimal';
    return 'calm';
  }
  
  return 'calm';
}

export interface SceneResult {
  scene: Scene;
  vibe: Vibe;
  confidence: number;
  label: string;
}

export function useSceneDetection(
  videoRef: React.RefObject<HTMLVideoElement>,
  cameraActive: boolean,
  isPaused: boolean = false
) {
  const [result, setResult] = useState<SceneResult | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const modelRef = useRef<{ classify: (el: HTMLVideoElement) => Promise<{ className: string; probability: number }[]> } | null>(null);
  const lastProcessedRef = useRef<number>(0);

  useEffect(() => {
    let cancelled = false;
    async function loadModel() {
      if (!cameraActive) return;
      try {
        const mobilenet = await import('@tensorflow-models/mobilenet');
        const model = await mobilenet.load({ version: 2, alpha: 0.5 });
        if (!cancelled) {
          modelRef.current = model;
          setIsDetecting(true);
        }
      } catch (err) {
        console.error("Scene detector loading fail", err);
      }
    }
    loadModel();
    return () => { cancelled = true; };
  }, [cameraActive]);

  const runDetection = useCallback(async (now: number) => {
    if (!videoRef.current || !modelRef.current || isPaused) return;
    if (videoRef.current.readyState < 2) return;

    if (now - lastProcessedRef.current < 2000) return;
    lastProcessedRef.current = now;

    try {
      const predictions = await modelRef.current.classify(videoRef.current);
      
      let sceneWeights: Record<Scene, number> = { indoor: 0, outdoor: 0, nature: 0, street: 0 };
      let bestWeight = 0;
      let bestScene: Scene = 'outdoor';
      const labels = predictions.slice(0, 5).map(p => p.className.toLowerCase());

      for (const pred of predictions.slice(0, 10)) {
        const lower = pred.className.toLowerCase();
        for (const [keyword, scene] of Object.entries(SCENE_MAP)) {
          if (lower.includes(keyword)) {
            sceneWeights[scene] += pred.probability;
            break;
          }
        }
      }

      for (const [scene, weight] of Object.entries(sceneWeights)) {
        if (weight > bestWeight) {
          bestWeight = weight;
          bestScene = scene as Scene;
        }
      }

      setResult({
        scene: bestScene,
        confidence: bestWeight,
        label: predictions[0].className.split(',')[0],
        vibe: deriveVibe(bestScene, labels),
      });
    } catch {
       // silent fail
    }
  }, [videoRef, isPaused]);

  useEffect(() => {
    if (!isDetecting || !cameraActive || isPaused) return;
    let frameId: number;
    const loop = (ts: number) => {
      frameId = requestAnimationFrame(loop);
      runDetection(ts);
    };
    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [isDetecting, cameraActive, isPaused, runDetection]);

  return result;
}
