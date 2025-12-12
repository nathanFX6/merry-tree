import React from 'react';

interface ChristmasTreeProps {
  showGifts: boolean;
}

const ChristmasTree: React.FC<ChristmasTreeProps> = ({ showGifts }) => {
  return (
    <div className="relative flex flex-col items-center justify-end h-[80vh] w-full max-w-2xl mx-auto z-10 transition-all duration-1000">
      
      {/* Scaled Wrapper for Tree Content */}
      <div className="transform scale-150 origin-bottom flex flex-col items-center mb-8">
          {/* Star */}
          <div className="z-20 mb-[-10px] animate-pulse">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="yellow" className="drop-shadow-[0_0_15px_rgba(255,255,0,0.8)]">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>

          {/* Tree Layers */}
          <div className="relative flex flex-col items-center drop-shadow-2xl">
            {/* Top Layer */}
            <div className="w-0 h-0 border-l-[60px] border-r-[60px] border-b-[80px] border-l-transparent border-r-transparent border-b-green-600 -mb-8 relative">
              <div className="absolute top-[40px] -left-[10px] w-4 h-4 bg-red-500 rounded-full animate-bounce delay-100 shadow-[0_0_5px_red]"></div>
              <div className="absolute top-[50px] left-[15px] w-4 h-4 bg-blue-400 rounded-full animate-bounce delay-300 shadow-[0_0_5px_blue]"></div>
            </div>
            {/* Middle Layer */}
            <div className="w-0 h-0 border-l-[90px] border-r-[90px] border-b-[100px] border-l-transparent border-r-transparent border-b-green-700 -mb-8 relative">
              <div className="absolute top-[60px] -left-[30px] w-5 h-5 bg-yellow-400 rounded-full animate-bounce delay-200 shadow-[0_0_5px_yellow]"></div>
              <div className="absolute top-[30px] left-[10px] w-5 h-5 bg-purple-500 rounded-full animate-bounce delay-500 shadow-[0_0_5px_purple]"></div>
              <div className="absolute top-[70px] left-[40px] w-5 h-5 bg-white rounded-full animate-bounce delay-75 shadow-[0_0_5px_white]"></div>
            </div>
            {/* Bottom Layer */}
            <div className="w-0 h-0 border-l-[120px] border-r-[120px] border-b-[120px] border-l-transparent border-r-transparent border-b-green-800 relative">
              <div className="absolute top-[60px] -left-[60px] w-6 h-6 bg-pink-500 rounded-full animate-bounce delay-1000 shadow-[0_0_5px_pink]"></div>
              <div className="absolute top-[90px] -left-[20px] w-6 h-6 bg-cyan-300 rounded-full animate-bounce delay-150 shadow-[0_0_5px_cyan]"></div>
              <div className="absolute top-[50px] left-[30px] w-6 h-6 bg-orange-400 rounded-full animate-bounce delay-500 shadow-[0_0_5px_orange]"></div>
              <div className="absolute top-[100px] left-[60px] w-6 h-6 bg-red-600 rounded-full animate-bounce delay-300 shadow-[0_0_5px_red]"></div>
            </div>
            
            {/* Trunk */}
            <div className="w-16 h-24 bg-yellow-900 mt-0 flex justify-center items-center shadow-inner">
              <div className="w-12 h-full border-r border-l border-yellow-950 opacity-30"></div>
            </div>
          </div>

          {/* Gifts - Positioned relatively within the scaled group or absolutely at bottom of this group */}
          <div className={`absolute bottom-0 w-full flex justify-center gap-4 transition-all duration-1000 ${showGifts ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Gift 1 */}
            <div className="relative w-16 h-16 bg-red-600 rounded shadow-lg flex items-center justify-center -ml-24 mt-4">
              <div className="absolute w-4 h-full bg-yellow-400"></div>
              <div className="absolute h-4 w-full bg-yellow-400"></div>
              <div className="absolute -top-3 w-8 h-4 bg-yellow-400 rounded-full border border-yellow-600 rotate-45"></div>
              <div className="absolute -top-3 w-8 h-4 bg-yellow-400 rounded-full border border-yellow-600 -rotate-45"></div>
            </div>

            {/* Gift 2 */}
            <div className="relative w-20 h-14 bg-blue-600 rounded shadow-lg flex items-center justify-center mt-6 z-20">
              <div className="absolute w-4 h-full bg-white"></div>
              <div className="absolute h-4 w-full bg-white"></div>
              <div className="absolute -top-3 w-8 h-4 bg-white rounded-full border-2 border-gray-200 rotate-45"></div>
              <div className="absolute -top-3 w-8 h-4 bg-white rounded-full border-2 border-gray-200 -rotate-45"></div>
            </div>

            {/* Gift 3 */}
            <div className="relative w-14 h-20 bg-green-500 rounded shadow-lg flex items-center justify-center -mr-20 mt-2">
              <div className="absolute w-3 h-full bg-red-500"></div>
              <div className="absolute h-3 w-full bg-red-500"></div>
              <div className="absolute -top-2 w-6 h-3 bg-red-500 rounded-full border border-red-800 rotate-45"></div>
              <div className="absolute -top-2 w-6 h-3 bg-red-500 rounded-full border border-red-800 -rotate-45"></div>
            </div>
          </div>
      </div>

      {/* Snow floor */}
      <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[200%] h-24 bg-white blur-xl opacity-20 rounded-full pointer-events-none"></div>

    </div>
  );
};

export default ChristmasTree;