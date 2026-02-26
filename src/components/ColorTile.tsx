import * as React from 'react';
import { cn } from '@/lib/utils';

interface ColorTileProps {
  color: string;
  colorName: string;
  onClick: () => void;
  disabled?: boolean;
  isCorrect?: boolean;
  showFeedback?: boolean;
}

export default function ColorTile({ 
  color, 
  colorName, 
  onClick, 
  disabled = false,
  isCorrect = false,
  showFeedback = false
}: ColorTileProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative w-full aspect-square rounded-2xl shadow-xl transform transition-all duration-150",
        "hover:scale-110 hover:shadow-2xl active:scale-95",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100",
        "border-4 border-white/20",
        showFeedback && isCorrect && "ring-4 ring-green-400 ring-offset-4 scale-110 shadow-2xl",
        showFeedback && !isCorrect && "ring-4 ring-red-400 ring-offset-4 scale-90 opacity-40"
      )}
      style={{ backgroundColor: color }}
      aria-label={`Tap ${colorName}`}
    >
      {/* Shine effect overlay */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
      
      {/* Pulse animation for game feel */}
      {!disabled && !showFeedback && (
        <div className="absolute inset-0 rounded-2xl animate-pulse bg-white/10" />
      )}
    </button>
  );
}