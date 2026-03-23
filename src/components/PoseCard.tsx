import React from 'react';
import { Pose } from '@/data/poses';
import { cn } from '@/lib/utils';

interface PoseCardProps {
  pose: Pose;
  isSelected: boolean;
  onSelect: () => void;
  index: number;
}

const PoseCard: React.FC<PoseCardProps> = ({ pose, isSelected, onSelect, index }) => {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'pose-card text-left min-w-[160px] max-w-[180px] flex-shrink-0 animate-fade-up',
        isSelected && 'pose-card-selected'
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <p className={cn(
        'text-xs font-semibold tracking-wide uppercase mb-1 transition-colors duration-300',
        isSelected ? 'text-primary' : 'text-muted-foreground'
      )}>
        {pose.name}
      </p>
      <p className="text-[11px] leading-relaxed text-secondary-foreground">
        {pose.instruction}
      </p>
      {isSelected && (
        <div className="mt-2 space-y-1 animate-fade-in">
          <Detail label="Head" value={pose.head} />
          <Detail label="Hands" value={pose.hands} />
          <Detail label="Legs" value={pose.legs} />
        </div>
      )}
    </button>
  );
};

const Detail: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <p className="text-[10px] text-muted-foreground">
    <span className="text-primary font-medium">{label}:</span> {value}
  </p>
);

export default PoseCard;
