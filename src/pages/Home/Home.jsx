import React, { useRef, useEffect, useState } from 'react';
import Heading from './Heading';
import ClickSpark from '../../components/ClickSpark';

function Home() {

  return (
    <div className="relative min-h-screen overflow-x-hidden flex items-center justify-center">
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 relative z-10">
        <div className="w-full max-w-6xl mx-auto text-center space-y-6 flex flex-col items-center">
          <ClickSpark
            sparkColor='#fff'
            sparkSize={14}
            sparkRadius={22}
            sparkCount={9}
            duration={450}
            className="w-full"
          >
            <Heading />
          </ClickSpark>
          <p className="text-lg sm:text-xl text-white/80 font-poppins max-w-2xl mx-auto leading-relaxed">
            Discover the intersection of art and technology in our immersive gallery experience
          </p>
          
          <div className="mt-8 animate-bounce">
            <svg className="w-8 h-8 mx-auto text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
