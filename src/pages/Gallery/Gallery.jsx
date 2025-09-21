import React from 'react';
import ClickSpark from '../../components/ClickSpark';

function Gallery() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden pt-24 pb-12 px-4">
      {/* Title Section */}
      <div className="w-full max-w-6xl mx-auto mb-12 text-center">
        <ClickSpark
          sparkColor='#fff'
          sparkSize={14}
          sparkRadius={22}
          sparkCount={9}
          duration={450}
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent drop-shadow-[0_8px_32px_rgba(255,255,255,0.3)] leading-tight">
            Gallery
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-white/80 font-poppins max-w-3xl mx-auto leading-relaxed">
            Explore our digital art gallery
          </p>
        </ClickSpark>
      </div>

      {/* Gallery Message */}
      <div className="w-full max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Gallery Coming Soon</h2>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed">
            We're currently curating an amazing collection of digital art for you.
            Check back soon to explore our gallery!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Gallery;
