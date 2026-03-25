export type Scene = 'indoor' | 'outdoor' | 'nature' | 'street';
export type Vibe = 'calm' | 'busy' | 'minimal';

export interface Pose {
  id: string;
  name: string;
  instruction: string;
  imageUrl: string;
  vibe: Vibe;
  head: string;
  hands: string;
  legs: string;
  tags: string[];
}

export const sceneEmojis: Record<Scene, string> = {
  indoor: '🏠',
  outdoor: '☀️',
  nature: '🌿',
  street: '🏙️',
};

export const sceneColors: Record<Scene, string> = {
  indoor: 'hsl(220 70% 65%)',
  outdoor: 'hsl(45 90% 60%)',
  nature: 'hsl(145 60% 50%)',
  street: 'hsl(280 60% 65%)',
};

export const sceneLabels: Record<Scene, string> = {
  indoor: 'Indoor',
  outdoor: 'Outdoor',
  nature: 'Nature',
  street: 'Street',
};

export const poses: Record<Scene, Pose[]> = {
  indoor: [
    {
      id: 'indoor-minimal-lean',
      name: 'Window Soft Look',
      instruction: 'Lean against a window frame, look softly outside with a slight smile.',
      imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=90&fit=crop',
      vibe: 'minimal',
      head: 'Tilted slightly towards window',
      hands: 'One hand touching the glass lightly',
      legs: 'Crossed at the ankles',
      tags: ['minimal', 'soft', 'window'],
    },
    {
      id: 'indoor-calm-chair',
      name: 'The Thinker Sit',
      instruction: 'Sit on a stylist chair, lean forward slightly with hand on chin.',
      imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cbb41?w=800&q=90&fit=crop',
      vibe: 'calm',
      head: 'Chin resting on hand',
      hands: 'One on knee, one on chin',
      legs: 'One leg crossed over the other',
      tags: ['calm', 'sitting', 'editorial'],
    },
    {
      id: 'indoor-busy-cafe',
      name: 'Cafe Candid',
      instruction: 'Hold a cup, look away as if talking to someone off-camera.',
      imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=90&fit=crop',
      vibe: 'busy',
      head: 'Turned 45 degrees away',
      hands: 'Holding a drink or phone',
      legs: 'Natural walking stance or tucked under table',
      tags: ['busy', 'candid', 'lifestyle'],
    },
  ],
  outdoor: [
    {
      id: 'outdoor-calm-stroll',
      name: 'The Serene Walk',
      instruction: 'Walk slowly toward the camera, hands relaxed, looking down.',
      imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=90&fit=crop',
      vibe: 'calm',
      head: 'Looking down and slightly away',
      hands: 'Loose at sides',
      legs: 'Mid-stride, one foot forward',
      tags: ['calm', 'motion', 'natural'],
    },
    {
      id: 'outdoor-busy-crossing',
      name: 'Urban Energy',
      instruction: 'Walk with purpose across the frame, arms swinging naturally.',
      imageUrl: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=800&q=90&fit=crop',
      vibe: 'busy',
      head: 'Looking straight ahead',
      hands: 'Active motion stance',
      legs: 'Wide confident stride',
      tags: ['busy', 'street', 'power'],
    },
    {
      id: 'outdoor-minimal-sky',
      name: 'Skyward Gaze',
      instruction: 'Stand against a clear wall or sky, look up with arms open.',
      imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=90&fit=crop',
      vibe: 'minimal',
      head: 'Tilted back toward sky',
      hands: 'Open and wide',
      legs: 'Stability stance, shoulder width',
      tags: ['minimal', 'free', 'joy'],
    },
  ],
  nature: [
    {
      id: 'nature-calm-path',
      name: 'Among the Trees',
      instruction: 'Stand on a path, looking into the forest with hands in pockets.',
      imageUrl: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=800&q=90&fit=crop',
      vibe: 'calm',
      head: 'Looking into distance',
      hands: 'Both in pockets',
      legs: 'Relaxed, weight on one side',
      tags: ['calm', 'nature', 'serene'],
    },
    {
      id: 'nature-minimal-field',
      name: 'Field Dreamer',
      instruction: 'Sit in tall grass, lean back on your hands, look at the sun.',
      imageUrl: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=90&fit=crop',
      vibe: 'minimal',
      head: 'Eyes closed, chin up',
      hands: 'Resting on ground behind you',
      legs: 'Stretched out or loosely bent',
      tags: ['minimal', 'field', 'soft'],
    },
  ],
  street: [
    {
      id: 'street-busy-cross',
      name: 'City Strut',
      instruction: 'Bold walking pose with a glance back over your shoulder.',
      imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cbb41?w=800&q=90&fit=crop',
      vibe: 'busy',
      head: 'Glancing over shoulder',
      hands: 'Adjusting jacket or hair',
      legs: 'Crossing over in a walk gait',
      tags: ['busy', 'urban', 'chic'],
    },
    {
      id: 'street-minimal-wall',
      name: 'The Shadow Player',
      instruction: 'Lean against a geometric wall, use shadows for a minimal look.',
      imageUrl: 'https://images.unsplash.com/photo-1533227260828-531c6a715f57?w=800&q=90&fit=crop',
      vibe: 'minimal',
      head: 'Casting a shadow, profile view',
      hands: 'In pockets or one on wall',
      legs: 'One leg bent, foot against wall',
      tags: ['minimal', 'geometry', 'editorial'],
    },
  ],
};
