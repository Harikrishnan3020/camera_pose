import React from 'react';
import type { Keypoint } from '@tensorflow-models/pose-detection';

interface StickFigureOverlayProps {
  keypoints: Keypoint[];
  videoWidth: number;
  videoHeight: number;
  mirror: boolean;
  opacity?: number;
}

const StickFigureOverlay: React.FC<StickFigureOverlayProps> = ({ 
  keypoints, 
  videoWidth, 
  videoHeight, 
  mirror,
  opacity = 0.6
}) => {
  if (!keypoints || keypoints.length === 0) return null;

  // Keypoints scaling logic
  const scaleX = (x: number) => (mirror ? (videoWidth - x) : x) * (100 / videoWidth);
  const scaleY = (y: number) => (y / videoHeight) * 100;

  // Define bone connections
  const connections = [
    ['nose', 'left_eye'], ['nose', 'right_eye'],
    ['left_eye', 'left_ear'], ['right_eye', 'right_ear'],
    ['left_shoulder', 'right_shoulder'],
    ['left_shoulder', 'left_elbow'], ['left_elbow', 'left_wrist'],
    ['right_shoulder', 'right_elbow'], ['right_elbow', 'right_wrist'],
    ['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip'],
    ['left_hip', 'right_hip'],
    ['left_hip', 'left_knee'], ['left_knee', 'left_ankle'],
    ['right_hip', 'right_knee'], ['right_knee', 'right_ankle'],
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-10" style={{ opacity }}>
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Draw Bones (Lines) */}
        {connections.map(([p1, p2], idx) => {
          const k1 = keypoints.find(k => k.name === p1);
          const k2 = keypoints.find(k => k.name === p2);
          
          if (!k1 || !k2 || (k1.score ?? 0) < 0.3 || (k2.score ?? 0) < 0.3) return null;
          
          return (
            <line
              key={`bond-${idx}`}
              x1={`${scaleX(k1.x)}%`}
              y1={`${scaleY(k1.y)}%`}
              x2={`${scaleX(k2.x)}%`}
              y2={`${scaleY(k2.y)}%`}
              stroke="rgba(96,165,250,0.8)"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          );
        })}

        {/* Draw Joints (Dots) */}
        {keypoints.map((k, idx) => {
          if ((k.score ?? 0) < 0.4) return null;
          return (
            <circle
              key={`joint-${idx}`}
              cx={`${scaleX(k.x)}%`}
              cy={`${scaleY(k.y)}%`}
              r="0.5"
              fill="rgba(59,130,246,1)"
              style={{ filter: 'drop-shadow(0 0 2px rgba(96,165,250,0.5))' }}
            />
          );
        })}
      </svg>
    </div>
  );
};

export default StickFigureOverlay;
