import * as React from 'react';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Play, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

const HowToPlay = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              How to Play
            </h1>
            <p className="text-lg text-gray-600">
              Learn the rules and master ColorTap!
            </p>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="text-purple-600" size={24} />
                Getting Started
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-purple-600">1</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Start the Game</h3>
                  <p className="text-gray-600">Click the "Start Game" button to begin a new session.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-purple-600">2</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Read the Instruction</h3>
                  <p className="text-gray-600">Look at the color name displayed at the top of the game area.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-purple-600">3</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Find the Color</h3>
                  <p className="text-gray-600">Quickly identify the color tile that matches the instruction.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-purple-600">4</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Tap Fast!</h3>
                  <p className="text-gray-600">Tap the correct color tile as quickly as possible to earn maximum points.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="text-green-600" size={24} />
                Correct Answer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                When you tap the correct color, you'll earn points based on your reaction time. 
                The game will automatically advance to the next round after a brief celebration.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircle className="text-red-600" size={24} />
                Wrong Answer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                If you tap the wrong color, you'll see a visual indicator and the game will wait 
                for you to try again. No points are awarded for incorrect answers.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RotateCcw className="text-orange-600" size={24} />
                Ending the Game
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                You can end the game at any time by clicking the "End Game" button. 
                Your final score, total rounds, and average reaction time will be displayed.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-r from-purple-100 to-pink-100 border-0">
            <CardContent className="pt-6">
              <p className="text-center text-sm text-gray-600">
                💡 <strong>Pro Tip:</strong> The faster you react, the more points you earn! 
                Try to keep your average reaction time under 500ms for maximum scores.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <MadeWithApplaa />
    </div>
  );
};

export default HowToPlay;