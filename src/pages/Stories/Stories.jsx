import React from 'react';
import ClickSpark from '../../components/ClickSpark';
import MagicBento from '../../components/MagicBento';
import { Palette, Camera, Brush, GalleryVerticalEnd } from 'lucide-react';

function Stories() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden pt-24 pb-12 px-4">
      {/* Title Section */}
      <div className="w-full max-w-6xl mx-auto mb-12">
        <ClickSpark
          sparkColor='#fff'
          sparkSize={16}
          sparkRadius={24}
          sparkCount={12}
          duration={500}
        >
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight font-playfair bg-gradient-to-r from-[#ffffff] via-[#d9d9d9] to-[#a6a6a6] bg-clip-text text-transparent drop-shadow-[0_8px_32px_rgba(255,255,255,0.3)] leading-tight">
              Art Stories
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-white/80 font-poppins max-w-3xl mx-auto leading-relaxed">
              Immersive journeys into the world of contemporary art and its creators
            </p>
          </div>
        </ClickSpark>
      </div>

{/* MagicBento Grid */}
      <div className="w-full max-w-6xl mx-auto">
        <MagicBento 
          textAutoHide={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={100}
          particleCount={20}
          particleSize={1}
          glowColor="132, 0, 255"
          className="w-full min-h-[60vh]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {/* Featured Story - Full Width */}
            <div className="md:col-span-2 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-400/30 transition-all duration-300 group h-full flex flex-col" data-bento-item>
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 rounded-xl bg-purple-900/40 flex items-center justify-center mr-3 group-hover:bg-purple-900/60 transition-all duration-300">
                  <Palette className="w-6 h-6 text-purple-300" />
                </div>
                <div>
                  <span className="text-sm text-purple-300 font-medium">FEATURED STORY</span>
                  <h3 className="text-2xl font-bold text-white">The Ethereal Realms of Maria Chen</h3>
                </div>
              </div>
              <p className="text-white/80 text-base leading-relaxed mb-6 flex-grow">
                An intimate exploration of Maria Chen's latest collection, where traditional Chinese ink meets digital surrealism. Discover how she blends centuries-old techniques with modern technology.
              </p>
              <div className="flex items-center text-sm text-purple-300 font-medium">
                Read Full Story
                <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Artist Profile */}
            <div className="bg-gradient-to-br from-gray-900/40 to-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-400/30 transition-all duration-300 group h-full" data-bento-item>
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 rounded-xl bg-blue-900/40 flex items-center justify-center mr-3 group-hover:bg-blue-900/60 transition-all duration-300">
                  <Brush className="w-6 h-6 text-blue-300" />
                </div>
                <div>
                  <span className="text-sm text-blue-300 font-medium">ARTIST PROFILE</span>
                  <h3 className="text-xl font-bold text-white">Studio Visits</h3>
                </div>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Step inside the creative sanctuaries of today's most innovative artists. Our exclusive studio tours reveal the spaces where masterpieces come to life.
              </p>
              <div className="flex items-center text-sm text-blue-300 font-medium">
                Explore Studios
                <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Technique Spotlight */}
            <div className="bg-gradient-to-br from-amber-900/20 to-amber-800/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-amber-400/30 transition-all duration-300 group h-full" data-bento-item>
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 rounded-xl bg-amber-900/30 flex items-center justify-center mr-3 group-hover:bg-amber-900/50 transition-all duration-300">
                  <svg className="w-8 h-8 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div>
                  <span className="text-sm text-amber-300 font-medium">TECHNIQUE SPOTLIGHT</span>
                  <h3 className="text-xl font-bold text-white">Lost & Found</h3>
                </div>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Rediscovering ancient painting techniques and their revival in contemporary art practice. A journey through time and tradition.
              </p>
              <div className="flex items-center text-sm text-amber-300 font-medium">
                Learn Techniques
                <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Exhibition Preview */}
            <div className="md:col-span-2 bg-gradient-to-br from-pink-900/20 to-purple-900/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-pink-400/30 transition-all duration-300 group h-full" data-bento-item>
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-full md:w-2/5">
                  <div className="aspect-w-16 aspect-h-9 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-pink-200/50">
                      <GalleryVerticalEnd className="w-12 h-12" />
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-pink-300 font-medium">UPCOMING EXHIBITION</span>
                  <h3 className="text-2xl font-bold text-white mb-3">Abstract Realities: The New Wave</h3>
                  <p className="text-white/80 text-base mb-4">
                    Experience the future of abstract art as 12 groundbreaking artists redefine the boundaries of perception and reality in this highly anticipated exhibition.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-pink-900/30 text-pink-100 px-4 py-2 rounded-full text-sm font-medium">
                      Opening: Oct 15, 2023
                    </div>
                    <div className="bg-purple-900/30 text-purple-100 px-4 py-2 rounded-full text-sm font-medium">
                      Curated by: The Modern Art Collective
                    </div>
                  </div>
                  <button className="mt-6 px-6 py-2.5 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full text-sm font-medium hover:opacity-90 transition-all duration-300 transform hover:-translate-y-0.5">
                    Get Tickets
                  </button>
                </div>
              </div>
            </div>
          </div>
        </MagicBento>
      </div>
    </div>
  );
}

export default Stories;