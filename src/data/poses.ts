export type Scene = 'indoor' | 'outdoor' | 'nature' | 'street';

export interface Pose {
  id: string;
  name: string;
  instruction: string;
  head: string;
  hands: string;
  legs: string;
}

export const sceneEmojis: Record<Scene, string> = {
  indoor: '🏠',
  outdoor: '☀️',
  nature: '🌿',
  street: '🏙️',
};

export const poses: Record<Scene, Pose[]> = {
  indoor: [
    {
      id: 'confident-stand',
      name: 'Confident Stand',
      instruction: 'Stand straight, one leg slightly forward, hands relaxed at sides',
      head: 'Chin slightly up, eyes forward',
      hands: 'Relaxed at sides, fingers loose',
      legs: 'One leg slightly forward, weight on back leg',
    },
    {
      id: 'seated-lean',
      name: 'Seated Lean',
      instruction: 'Sit, lean slightly forward, one elbow on knee',
      head: 'Tilted slightly, looking at camera',
      hands: 'One elbow on knee, other relaxed',
      legs: 'Knees apart, feet flat on floor',
    },
    {
      id: 'wall-lean',
      name: 'Wall Lean',
      instruction: 'Lean back against wall, one leg bent, hands in pocket',
      head: 'Relaxed, slight tilt to side',
      hands: 'Both in pockets or one out',
      legs: 'One leg bent with foot on wall',
    },
  ],
  outdoor: [
    {
      id: 'walk-shot',
      name: 'Walk Shot',
      instruction: 'Walk forward naturally, one leg stepping, arms swinging',
      head: 'Looking slightly away, natural',
      hands: 'Swinging naturally mid-stride',
      legs: 'One leg forward mid-step',
    },
    {
      id: 'power-pose',
      name: 'Power Pose',
      instruction: 'Stand wide, hands on hips, shoulders back',
      head: 'Chin up, confident gaze',
      hands: 'Firmly on hips',
      legs: 'Shoulder-width apart, grounded',
    },
    {
      id: 'casual-pocket',
      name: 'Casual Pocket',
      instruction: 'One leg crossed slightly, both hands in pockets',
      head: 'Relaxed, soft smile',
      hands: 'Both in pockets, thumbs out',
      legs: 'One crossed in front of other',
    },
  ],
  nature: [
    {
      id: 'open-arms',
      name: 'Open Arms',
      instruction: 'Stand wide, stretch arms outward, face slightly up',
      head: 'Tilted up toward sky',
      hands: 'Stretched wide to sides',
      legs: 'Wide stance, grounded',
    },
    {
      id: 'side-look',
      name: 'Side Look',
      instruction: 'Turn body sideways, shift weight to one leg, look away',
      head: 'Turned away from camera',
      hands: 'One on hip, other relaxed',
      legs: 'Weight on far leg, near leg relaxed',
    },
    {
      id: 'step-forward',
      name: 'Step Forward',
      instruction: 'One foot forward, body leaning slightly ahead',
      head: 'Looking forward with purpose',
      hands: 'Natural at sides, slight motion',
      legs: 'One foot clearly ahead',
    },
  ],
  street: [
    {
      id: 'crosswalk-walk',
      name: 'Crosswalk Walk',
      instruction: 'Walk like candid, long steps, relaxed arms',
      head: 'Looking ahead naturally',
      hands: 'Swinging or holding something',
      legs: 'Long confident stride',
    },
    {
      id: 'lean-cross',
      name: 'Lean & Cross',
      instruction: 'Lean on wall, legs crossed, hands relaxed',
      head: 'Looking to the side, relaxed',
      hands: 'Crossed or in jacket',
      legs: 'Ankles crossed casually',
    },
    {
      id: 'phone-candid',
      name: 'Phone Candid',
      instruction: 'Slightly bend head, hold phone, natural stance',
      head: 'Slightly tilted down at phone',
      hands: 'One holding phone, other free',
      legs: 'Casual stance, slight lean',
    },
  ],
};
