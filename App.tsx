import React, { useState } from 'react';
import ChristmasTree from './components/ChristmasTree';
import Fireworks from './components/Fireworks';
import GestureCamera from './components/GestureCamera';
import { GestureType } from './types';

const App: React.FC = () => {
  const [showFireworks, setShowFireworks] = useState(false);
  const [showGifts, setShowGifts] = useState(true);
  const [message, setMessage] = useState("Make a Fist ✊ or Cross Arms 🙅‍♂️");

  const handleGesture = (gesture: GestureType) => {
    console.log("Detected:", gesture);
    if (gesture === GestureType.CROSS) {
      if (!showFireworks) {
        setShowFireworks(true);
        // Gifts disappear when fireworks start? Or stay?
        // Requirement says "restore gift scene" on Fist. 
        // Let's assume fireworks are an overlay on the tree, maybe gifts hide for safety?
        // Or "releasing fireworks" implies a celebration mode. 
        // I will keep the tree visible but maybe hide gifts temporarily or just layer fireworks.
        // The prompt says "restore the scene with gifts" implying the gift scene might be altered or gifts missing during fireworks.
        // I'll keep gifts hidden during fireworks to make the "restore" action meaningful.
        setShowGifts(false);
        setMessage("Fireworks! 🎆 (Make a Fist ✊ to stop)");
      }
    } else if (gesture === GestureType.FIST) {
      if (showFireworks || !showGifts) {
        setShowFireworks(false);
        setShowGifts(true);
        setMessage("Peaceful Night 🎁 (Cross Arms 🙅‍♂️ for Fireworks)");
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden flex flex-col items-center">
      
      {/* Background Stars/Snow (CSS only for simplicity) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full opacity-70 animate-pulse"></div>
          <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-white rounded-full opacity-50 animate-pulse delay-700"></div>
          <div className="absolute top-40 left-1/4 w-1 h-1 bg-white rounded-full opacity-60 animate-pulse delay-300"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full opacity-80 animate-pulse delay-500"></div>
      </div>

      {/* Main Content */}
      <main className="flex-grow flex flex-col justify-end w-full pb-10">
        <ChristmasTree showGifts={showGifts} />
      </main>

      {/* Overlays */}
      {showFireworks && <Fireworks />}
      
      {/* Camera Controller */}
      <GestureCamera onGestureDetected={handleGesture} />

      {/* Instructions / Message */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 text-center pointer-events-none">
        <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-green-500 drop-shadow-sm font-serif mb-2 whitespace-nowrap">
            Merry Christmas Barry
        </h1>
        <p className="text-sm md:text-base text-gray-300 bg-black/40 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 transition-all">
            {message}
        </p>
      </div>

      {/* Hint Footer */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-500 z-10 max-w-xs">
          <p>Powered by Gemini Vision</p>
          <p className="mt-1">1. Enable Camera.</p>
          <p>2. Cross arms (X) for Fireworks.</p>
          <p>3. Fist (✊) to Reset.</p>
      </div>

    </div>
  );
};

export default App;