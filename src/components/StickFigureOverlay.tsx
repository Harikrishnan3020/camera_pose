import React from 'react';
import { Pose } from '@/data/poses';

interface StickFigureOverlayProps {
  pose: Pose;
}

const StickFigureOverlay: React.FC<StickFigureOverlayProps> = ({ pose }) => {
  const getFigurePaths = () => {
    switch (pose.id) {
      case 'confident-stand':
        return (
          <g>
            <circle cx="200" cy="80" r="22" /> {/* head */}
            <line x1="200" y1="102" x2="200" y2="220" /> {/* spine */}
            <line x1="200" y1="140" x2="150" y2="200" /> {/* left arm */}
            <line x1="200" y1="140" x2="250" y2="195" /> {/* right arm */}
            <line x1="200" y1="220" x2="175" y2="340" /> {/* left leg */}
            <line x1="200" y1="220" x2="215" y2="340" /> {/* right leg forward */}
          </g>
        );
      case 'seated-lean':
        return (
          <g>
            <circle cx="200" cy="100" r="22" />
            <line x1="200" y1="122" x2="210" y2="220" /> {/* spine leaning */}
            <line x1="210" y1="160" x2="170" y2="200" /> {/* left arm to knee */}
            <line x1="210" y1="160" x2="260" y2="190" /> {/* right arm */}
            <line x1="210" y1="220" x2="170" y2="300" /> {/* left leg */}
            <line x1="170" y1="300" x2="170" y2="340" />
            <line x1="210" y1="220" x2="240" y2="300" /> {/* right leg */}
            <line x1="240" y1="300" x2="240" y2="340" />
          </g>
        );
      case 'wall-lean':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="205" y2="220" /> {/* spine slight lean */}
            <line x1="205" y1="140" x2="170" y2="200" /> {/* arm in pocket */}
            <line x1="205" y1="140" x2="245" y2="200" />
            <line x1="205" y1="220" x2="185" y2="340" /> {/* standing leg */}
            <line x1="205" y1="220" x2="230" y2="280" /> {/* bent leg */}
            <line x1="230" y1="280" x2="240" y2="240" /> {/* foot on wall */}
          </g>
        );
      case 'walk-shot':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="200" y2="220" />
            <line x1="200" y1="140" x2="240" y2="190" /> {/* arm swing back */}
            <line x1="200" y1="140" x2="160" y2="185" /> {/* arm swing front */}
            <line x1="200" y1="220" x2="170" y2="340" /> {/* front leg */}
            <line x1="200" y1="220" x2="235" y2="340" /> {/* back leg */}
          </g>
        );
      case 'power-pose':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="200" y2="220" />
            <line x1="200" y1="140" x2="150" y2="170" /> {/* left arm to hip */}
            <line x1="150" y1="170" x2="160" y2="210" />
            <line x1="200" y1="140" x2="250" y2="170" /> {/* right arm to hip */}
            <line x1="250" y1="170" x2="240" y2="210" />
            <line x1="200" y1="220" x2="165" y2="340" /> {/* wide legs */}
            <line x1="200" y1="220" x2="235" y2="340" />
          </g>
        );
      case 'casual-pocket':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="200" y2="220" />
            <line x1="200" y1="140" x2="165" y2="210" /> {/* hands in pockets */}
            <line x1="200" y1="140" x2="235" y2="210" />
            <line x1="200" y1="220" x2="190" y2="340" />
            <line x1="200" y1="220" x2="200" y2="290" /> {/* crossed leg */}
            <line x1="200" y1="290" x2="185" y2="340" />
          </g>
        );
      case 'open-arms':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="200" y2="220" />
            <line x1="200" y1="140" x2="120" y2="150" /> {/* wide left arm */}
            <line x1="200" y1="140" x2="280" y2="150" /> {/* wide right arm */}
            <line x1="200" y1="220" x2="165" y2="340" />
            <line x1="200" y1="220" x2="235" y2="340" />
          </g>
        );
      case 'side-look':
        return (
          <g>
            <circle cx="210" cy="80" r="22" />
            <line x1="210" y1="102" x2="200" y2="220" /> {/* slight turn */}
            <line x1="200" y1="140" x2="160" y2="190" />
            <line x1="200" y1="140" x2="230" y2="180" /> {/* hand on hip */}
            <line x1="200" y1="220" x2="210" y2="340" /> {/* weight leg */}
            <line x1="200" y1="220" x2="185" y2="340" />
          </g>
        );
      case 'step-forward':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="195" y2="220" /> {/* lean forward */}
            <line x1="195" y1="140" x2="155" y2="195" />
            <line x1="195" y1="140" x2="240" y2="190" />
            <line x1="195" y1="220" x2="165" y2="340" /> {/* front foot */}
            <line x1="195" y1="220" x2="220" y2="340" />
          </g>
        );
      case 'crosswalk-walk':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="200" y2="220" />
            <line x1="200" y1="140" x2="245" y2="180" />
            <line x1="200" y1="140" x2="155" y2="185" />
            <line x1="200" y1="220" x2="160" y2="340" /> {/* long stride */}
            <line x1="200" y1="220" x2="240" y2="340" />
          </g>
        );
      case 'lean-cross':
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="205" y2="220" />
            <line x1="205" y1="140" x2="165" y2="170" /> {/* crossed arms */}
            <line x1="165" y1="170" x2="240" y2="165" />
            <line x1="205" y1="220" x2="195" y2="310" /> {/* crossed ankles */}
            <line x1="195" y1="310" x2="190" y2="340" />
            <line x1="205" y1="220" x2="210" y2="310" />
            <line x1="210" y1="310" x2="195" y2="340" />
          </g>
        );
      case 'phone-candid':
        return (
          <g>
            <circle cx="200" cy="85" r="22" /> {/* head tilted */}
            <line x1="200" y1="107" x2="200" y2="220" />
            <line x1="200" y1="140" x2="170" y2="160" /> {/* arm holding phone */}
            <line x1="170" y1="160" x2="180" y2="130" /> {/* phone up */}
            <line x1="200" y1="140" x2="240" y2="200" /> {/* other arm */}
            <line x1="200" y1="220" x2="190" y2="340" />
            <line x1="200" y1="220" x2="215" y2="340" />
          </g>
        );
      default:
        return (
          <g>
            <circle cx="200" cy="80" r="22" />
            <line x1="200" y1="102" x2="200" y2="220" />
            <line x1="200" y1="140" x2="155" y2="200" />
            <line x1="200" y1="140" x2="245" y2="200" />
            <line x1="200" y1="220" x2="180" y2="340" />
            <line x1="200" y1="220" x2="220" y2="340" />
          </g>
        );
    }
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-fade-in">
      <svg
        viewBox="0 0 400 420"
        className="w-48 h-auto opacity-50"
        style={{
          filter: 'drop-shadow(0 0 8px hsla(16, 90%, 65%, 0.4))',
        }}
      >
        <g
          fill="none"
          stroke="hsl(16, 90%, 65%)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {getFigurePaths()}
        </g>
        {/* Joint dots */}
        <g fill="hsl(16, 90%, 65%)">
          <circle cx="200" cy="220" r="4" opacity="0.6" /> {/* hip */}
          <circle cx="200" cy="140" r="3" opacity="0.6" /> {/* shoulder */}
        </g>
      </svg>
    </div>
  );
};

export default StickFigureOverlay;
