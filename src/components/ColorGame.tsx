import * as React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Trophy, Clock, RotateCcw, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ColorTile from './ColorTile';
import { showSuccess, showError } from '@/utils/toast';

interface Color {
  name: string;
  hex: string;
}

// Bright, vibrant colors for better game experience
const COLORS: Color[] = [
  { name: 'Red', hex: '#FF3B30' },
  { name: 'Blue', hex: '#007AFF' },
  { name: 'Green', hex: '#34C759' },
  { name: 'Yellow', hex: '#FFD60A' },
  { name: 'Purple', hex: '#AF52DE' },
  { name: 'Orange', hex: '#FF9500' },
  { name: 'Pink', hex: '#FF2D55' },
  { name: 'Cyan', hex: '#32ADE6' },
  { name: 'Lime', hex: '#AEEE00' },
  { name: 'Indigo', hex: '#5856D6' },
  { name: 'Rose', hex: '#FF375F' },
  { name: 'Teal', hex: '#5AC8FA' },
];

export default function ColorGame() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [targetColor, setTargetColor] = useState<Color | null>(null);
  const [availableColors, setAvailableColors] = useState<Color[]>([]);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [reactionTime, setReactionTime] = useState<number[]>([]);
  const [startTime, setStartTime] = useState<number>(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);

  const startGame = useCallback(() => {
    setGameState('playing');
    setScore(0);
    setRound(0);
    setReactionTime([]);
    nextRound();
  }, []);

  const nextRound = useCallback(() => {
    setRound(prev => prev + 1);
    setShowFeedback(false);
    
    // Select 4 random colors
    const shuffled = [...COLORS].sort(() => Math.random() - 0.5);
    const selectedColors = shuffled.slice(0, 4);
    setAvailableColors(selectedColors);
    
    // Pick one as target
    const target = selectedColors[Math.floor(Math.random() * selectedColors.length)];
    setTargetColor(target);
    setStartTime(Date.now());
  }, []);

  const handleColorTap = useCallback((color: Color) => {
    if (gameState !== 'playing' || !targetColor || showFeedback) return;

    const endTime = Date.now();
    const timeTaken = endTime - startTime;
    
    const isCorrect = color.name === targetColor.name;
    setLastCorrect(isCorrect);
    setShowFeedback(true);

    if (isCorrect) {
      const points = Math.max(100 - Math.floor(timeTaken / 10), 10);
      setScore(prev => prev + points);
      setReactionTime(prev => [...prev, timeTaken]);
      showSuccess(`+${points} points! ${timeTaken}ms`);
      
      setTimeout(() => {
        nextRound();
      }, 500);
    } else {
      showError('Wrong color! Try again.');
      setTimeout(() => {
        setShowFeedback(false);
      }, 500);
    }
  }, [gameState, targetColor, startTime, showFeedback, nextRound]);

  const endGame = useCallback(() => {
    setGameState('finished');
  }, []);

  const averageReaction = reactionTime.length > 0 
    ? Math.round(reactionTime.reduce((a, b) => a + b, 0) / reactionTime.length)
    : 0;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Score Card */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-xl">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Trophy size={24} />
              Score: {score}
            </span>
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              Round: {round}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm opacity-90">
            <Clock size={16} />
            <span>Avg Reaction: {averageReaction}ms</span>
          </div>
        </CardContent>
      </Card>

      {/* Game Area */}
      {gameState === 'idle' && (
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Ready to Play?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-gray-600">
              Test your reflexes by tapping the correct color as fast as you can!
            </p>
            <div className="flex justify-center gap-4">
              <Button 
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                <Zap className="mr-2" size={20} />
                Start Game
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {gameState === 'playing' && (
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-3xl font-bold">
              Tap the <span className="text-purple-600">{targetColor?.name}</span> color!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {availableColors.map((color) => (
                <ColorTile
                  key={color.name}
                  color={color.hex}
                  colorName={color.name}
                  onClick={() => handleColorTap(color)}
                  disabled={showFeedback}
                  isCorrect={color.name === targetColor?.name}
                  showFeedback={showFeedback}
                />
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <Button 
                onClick={endGame}
                variant="outline"
                className="border-gray-300"
              >
                End Game
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {gameState === 'finished' && (
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Game Over!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {score}
              </div>
              <p className="text-gray-600">Total Score</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{round}</div>
                <div className="text-sm text-gray-600">Rounds</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-pink-600">{averageReaction}ms</div>
                <div className="text-sm text-gray-600">Avg Reaction</div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Button 
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                <RotateCcw className="mr-2" size={20} />
                Play Again
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Disclaimer */}
      <div className="text-center text-sm text-gray-500 mt-8">
        <p>⚠️ For entertainment only</p>
      </div>
    </div>
  );
}