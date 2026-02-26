import * as React from 'react';
import Header from '@/components/Header';
import ColorGame from '@/components/ColorGame';
import { MadeWithApplaa } from '@/components/made-with-applaa';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            ColorTap
          </h1>
          <p className="text-lg text-gray-600">
            Test your reflexes! Tap the correct color as fast as you can.
          </p>
        </div>
        <ColorGame />
      </main>
      <MadeWithApplaa />
    </div>
  );
};

export default Index;