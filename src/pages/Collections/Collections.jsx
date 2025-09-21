import React from 'react';
import ClickSpark from '../../components/ClickSpark';

function Collections() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <ClickSpark
        sparkColor='#fff'
        sparkSize={14}
        sparkRadius={22}
        sparkCount={9}
        duration={450}
        className="w-full"
      >
        <div className="relative z-10 w-full px-3 xs:px-4 sm:px-6 md:px-8 pt-24 pb-12">
          <div className="w-full max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent drop-shadow-[0_8px_32px_rgba(255,255,255,0.25)] leading-tight mb-4">
                Collections
              </h1>
              <p className="text-sm xs:text-base sm:text-lg md:text-xl text-white/90 font-poppins max-w-2xl mx-auto leading-relaxed">
                Discover our curated art collections
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="h-40 bg-gradient-to-br from-purple-500/20 to-pink-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <div className="w-full h-full bg-repeat" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}></div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg sm:text-xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent mb-3">
                    Contemporary Masters
                  </h2>
                  <p className="text-white/80 font-poppins text-sm leading-relaxed mb-3">
                    Explore groundbreaking works from today's most influential artists.
                  </p>
                  <div className="text-white/60 font-poppins text-xs">
                    <span className="block">• 150+ Artworks</span>
                    <span className="block">• Digital & Traditional</span>
                  </div>
                </div>
              </div>

              {/* Classical Renaissance */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="h-40 bg-gradient-to-br from-amber-500/20 to-orange-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-40">
                    <div className="w-full h-full bg-repeat" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2.5L23.5 16 20 18.5z'/%3E%3C/g%3E%3C/svg%3E\")"}}></div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg sm:text-xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent mb-3">
                    Classical Renaissance
                  </h2>
                  <p className="text-white/80 font-poppins text-sm leading-relaxed mb-3">
                    Journey through the golden age of art with masterpieces from the Renaissance period.
                  </p>
                  <div className="text-white/60 font-poppins text-xs">
                    <span className="block">• 200+ Historical Pieces</span>
                    <span className="block">• 14th-17th Century</span>
                  </div>
                </div>
              </div>

              {/* Abstract Expressions */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="h-40 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-50">
                    <div className="w-full h-full bg-repeat" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='40' cy='40' r='4'/%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3Ccircle cx='60' cy='60' r='3'/%3E%3C/g%3E%3C/svg%3E\")"}}></div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg sm:text-xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent mb-3">
                    Abstract Expressions
                  </h2>
                  <p className="text-white/80 font-poppins text-sm leading-relaxed mb-3">
                    Dive into the world of abstract art where colors, forms, and emotions collide.
                  </p>
                  <div className="text-white/60 font-poppins text-xs">
                    <span className="block">• 120+ Abstract Works</span>
                    <span className="block">• Color & Form Studies</span>
                  </div>
                </div>
              </div>

              {/* Digital Innovations */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="h-40 bg-gradient-to-br from-green-500/20 to-teal-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-40">
                    <div className="w-full h-full bg-repeat" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='50' height='50' viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Crect x='10' y='10' width='8' height='8'/%3E%3Crect x='30' y='30' width='6' height='6'/%3E%3Crect x='15' y='35' width='4' height='4'/%3E%3C/g%3E%3C/svg%3E\")"}}></div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg sm:text-xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent mb-3">
                    Digital Innovations
                  </h2>
                  <p className="text-white/80 font-poppins text-sm leading-relaxed mb-3">
                    Discover the future of art through digital mediums and AI-generated works.
                  </p>
                  <div className="text-white/60 font-poppins text-xs">
                    <span className="block">• 80+ Digital Artworks</span>
                    <span className="block">• NFT & Crypto Art</span>
                  </div>
                </div>
              </div>

              {/* Sculpture Gallery */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="h-40 bg-gradient-to-br from-gray-500/20 to-slate-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <div className="w-full h-full bg-repeat" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpolygon points='15,5 25,20 5,20'/%3E%3C/g%3E%3C/svg%3E\")"}}></div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg sm:text-xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent mb-3">
                    Sculpture Gallery
                  </h2>
                  <p className="text-white/80 font-poppins text-sm leading-relaxed mb-3">
                    Experience three-dimensional art from classical marble to modern installations.
                  </p>
                  <div className="text-white/60 font-poppins text-xs">
                    <span className="block">• 90+ Sculptures</span>
                    <span className="block">• 360° Virtual Views</span>
                  </div>
                </div>
              </div>

              {/* Photography Arts */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="h-40 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-40">
                    <div className="w-full h-full bg-repeat" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='70' height='70' viewBox='0 0 70 70' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Crect x='20' y='20' width='30' height='20' rx='5'/%3E%3Ccircle cx='35' cy='30' r='8'/%3E%3C/g%3E%3C/svg%3E\")"}}></div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg sm:text-xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent mb-3">
                    Photography Arts
                  </h2>
                  <p className="text-white/80 font-poppins text-sm leading-relaxed mb-3">
                    Capture moments frozen in time through the lens of master photographers.
                  </p>
                  <div className="text-white/60 font-poppins text-xs">
                    <span className="block">• 300+ Photographs</span>
                    <span className="block">• Multiple Genres</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent mb-4 text-center">
                Our Collection at a Glance
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent">
                    1,000+
                  </div>
                  <div className="text-white/70 font-poppins text-xs mt-1">Artworks</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent">
                    250+
                  </div>
                  <div className="text-white/70 font-poppins text-xs mt-1">Artists</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent">
                    15
                  </div>
                  <div className="text-white/70 font-poppins text-xs mt-1">Categories</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent">
                    500+
                  </div>
                  <div className="text-white/70 font-poppins text-xs mt-1">Years Covered</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ClickSpark>
    </div>
  );
}

export default Collections;