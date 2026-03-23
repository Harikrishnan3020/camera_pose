import React from 'react';

interface CapturePreviewProps {
  imageUrl: string;
  onClose: () => void;
  onSave: () => void;
}

const CapturePreview: React.FC<CapturePreviewProps> = ({ imageUrl, onClose, onSave }) => {
  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-fade-in">
      <div className="flex-1 relative">
        <img
          src={imageUrl}
          alt="Captured"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="glass-panel p-6 flex gap-4 justify-center">
        <button
          onClick={onClose}
          className="px-8 py-3 rounded-full border border-border text-foreground text-sm font-medium transition-all duration-200 active:scale-95"
        >
          Retake
        </button>
        <button
          onClick={onSave}
          className="px-8 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold transition-all duration-200 active:scale-95"
        >
          Save to Gallery
        </button>
      </div>
    </div>
  );
};

export default CapturePreview;
