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
        "relative w-full aspect-square rounded-2xl shadow-lg transform transition-all duration-200",
        "hover:scale-105 hover:shadow-xl active:scale-95",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100",
        showFeedback && isCorrect && "ring-4 ring-green-400 ring-offset-2 scale-105",
        showFeedback && !isCorrect && "ring-4 ring-red-400 ring-offset-2 scale-95 opacity-50"
      )}
      style={{ backgroundColor: color }}
      aria-label={`Tap ${colorName}`}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white font-bold text-lg drop-shadow-lg opacity-0 hover:opacity-100 transition-opacity">
          {colorName}
        </span>
      </div>
    </button>
  );
}