import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import '../../styles/index.css';

function Heading() {
  const titleRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    );

    gsap.fromTo(
      taglineRef.current,
      { opacity: 0, y: 20 },
      { opacity: 0.85, y: 0, duration: 1.5, ease: 'power2.out', delay: 0.5 }
    );
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center justify-center">
      <h1
        ref={titleRef}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent drop-shadow-[0_8px_32px_rgba(255,255,255,0.25)] leading-tight text-center w-full px-4"
      >
        Artisan Marketplace
      </h1>
      <p
        ref={taglineRef}
        className="mt-3 sm:mt-4 md:mt-6 text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 font-poppins max-w-xs sm:max-w-lg md:max-w-2xl leading-relaxed text-center px-4"
      >
        Crafted with tradition. Designed for tomorrow.
      </p>
    </div>
  );
}

export default Heading;