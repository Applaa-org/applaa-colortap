import * as React from 'react';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Palette, Zap, Trophy } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              About ColorTap
            </h1>
            <p className="text-lg text-gray-600">
              A fun and fast-paced color matching game
            </p>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="text-purple-600" size={24} />
                What is ColorTap?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                ColorTap is an engaging reflex game that challenges you to identify and tap the correct color as quickly as possible. 
                The game displays a color name and presents you with multiple color tiles. Your task is to find and tap the matching color 
                before time runs out!
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="text-pink-600" size={24} />
                How Scoring Works
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Speed Bonus:</strong> Faster reactions earn more points</li>
                <li>• <strong>Base Score:</strong> Start with 100 points per correct tap</li>
                <li>• <strong>Time Penalty:</strong> Lose 1 point for every 10ms of reaction time</li>
                <li>• <strong>Minimum Points:</strong> You'll always earn at least 10 points for correct answers</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="text-orange-600" size={24} />
                Tips for High Scores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-700">
                <li>• Stay focused and minimize distractions</li>
                <li>• Position your finger close to the center of the screen</li>
                <li>• Practice regularly to improve your reaction time</li>
                <li>• Try to beat your average reaction time</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-r from-purple-100 to-pink-100 border-0">
            <CardContent className="pt-6">
              <p className="text-center text-sm text-gray-600">
                ⚠️ <strong>Disclaimer:</strong> This game is for entertainment purposes only. 
                While it can help improve reaction times and color recognition, results should not be 
                used for any medical or professional assessments.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <MadeWithApplaa />
    </div>
  );
};

export default About;