import React from 'react';
import ClickSpark from '../../components/ClickSpark';

function Exhibitions() {
  return (
    <div className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden">
      <ClickSpark
        sparkColor='#fff'
        sparkSize={14}
        sparkRadius={22}
        sparkCount={9}
        duration={450}
      >
        <div className="absolute inset-0 z-10 flex items-center justify-center text-center px-3 xs:px-4 sm:px-6 md:px-8">
          <div className="w-full max-w-6xl">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent drop-shadow-[0_8px_32px_rgba(255,255,255,0.25)] leading-tight ">
              Exhibitions
            </h1>
            <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 font-poppins max-w-xs sm:max-w-lg md:max-w-2xl mx-auto leading-relaxed">
              Current and upcoming exhibitions
            </p>
          </div>
        </div>
      </ClickSpark>
    </div>
  );
}

export default Exhibitions;
