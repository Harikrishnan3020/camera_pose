import React from 'react';
import { Scene, sceneEmojis } from '@/data/poses';

interface SceneBadgeProps {
  scene: Scene;
}

const SceneBadge: React.FC<SceneBadgeProps> = ({ scene }) => {
  return (
    <div className="scene-badge px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase animate-fade-in">
      Detected: {scene} {sceneEmojis[scene]}
    </div>
  );
};

export default SceneBadge;
