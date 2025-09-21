import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 50) {
          // Scrolling down & past 50px - hide completely
          setIsVisible(false);
        } else if (window.scrollY < lastScrollY) {
          // Scrolling up - show immediately
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);

  return (
    <nav className={`fixed top-2 xs:top-3 sm:top-4 md:top-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-7xl px-3 xs:px-4 sm:px-6 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-[120%]'}`}>
      <div className="flex items-center justify-between gap-1 xs:gap-2 sm:gap-4 md:gap-8 rounded-full px-3 xs:px-4 sm:px-6 md:px-10 py-1.5 xs:py-2 sm:py-3 w-full shadow-xl border border-white/20 bg-white/10 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/10">
        <Link to="/" className="text-white/90 font-semibold font-poppins text-sm sm:text-base">Artisan</Link>
        
        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm text-white/80 font-poppins">
          <li><Link to="/" className="hover:text-white transition-colors cursor-pointer">Home</Link></li>
          <li><Link to="/collections" className="hover:text-white transition-colors cursor-pointer">Collections</Link></li>
          <li><Link to="/gallery" className="hover:text-white transition-colors cursor-pointer">Gallery</Link></li>
          <li><Link to="/artists" className="hover:text-white transition-colors cursor-pointer">Artists</Link></li>
          <li><Link to="/exhibitions" className="hover:text-white transition-colors cursor-pointer">Exhibitions</Link></li>
          <li><Link to="/stories" className="hover:text-white transition-colors cursor-pointer">Stories</Link></li>
          <li><Link to="/about" className="hover:text-white transition-colors cursor-pointer">About</Link></li>
          <li><Link to="/contact" className="hover:text-white transition-colors cursor-pointer">Contact</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-white/90 p-1"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Sign In Button */}
        <Link to="/signin" className="hidden sm:block text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1 sm:py-1.5 bg-white/15 hover:bg-white/25 text-white/90 transition-colors border border-white/20">
          Sign In
        </Link>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 mx-4 rounded-2xl shadow-xl border border-white/20 bg-white/10 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/10">
          <ul className="flex flex-col gap-1 p-4 text-sm text-white/80 font-poppins">
            <li><Link to="/" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">Home</Link></li>
            <li><Link to="/collections" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">Collections</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">Gallery</Link></li>
            <li><Link to="/artists" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">Artists</Link></li>
            <li><Link to="/exhibitions" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">Exhibitions</Link></li>
            <li><Link to="/stories" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">Stories</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">About</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors cursor-pointer py-2 px-3 rounded-lg hover:bg-white/10 block">Contact</Link></li>
            <li className="sm:hidden border-t border-white/20 mt-2 pt-2">
              <Link to="/signin" className="w-full text-sm rounded-lg px-3 py-2 bg-white/15 hover:bg-white/25 text-white/90 transition-colors border border-white/20 block text-center">
                Sign In
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavBar;


