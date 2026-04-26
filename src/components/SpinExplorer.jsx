import React, { useState } from 'react';
import SpinnerModal from './SpinnerModal';

const SpinExplorer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative py-20 md:py-32 bg-[#0A0A0A] overflow-hidden">
      
      {/* 1. Enhanced Background Depth & Lighting */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.07] blur-2xl scale-110 pointer-events-none"
        style={{ backgroundImage: "url('/resort-bg.png')" }}
      ></div>
      
      {/* Gradient & Glow Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#1A1025] to-[#0A0A0A] pointer-events-none"></div>
      
      {/* Primary Radial Glow behind Spinner */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#A678D6]/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      {/* Secondary Soft Lighting Orbs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#A678D6]/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-[#8B5CF6]/5 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Subtle Dividers */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#A678D6]/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#A678D6]/30 to-transparent"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Text Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-8 md:gap-12 order-2 lg:order-1">
            <div className="space-y-4 md:space-y-8">
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="h-[1px] w-8 bg-[#A678D6]"></div>
                <p className="text-[#C084FC] text-xs md:text-sm font-black tracking-[0.5em] uppercase">
                  Spin & Explore
                </p>
                <div className="h-[1px] w-12 bg-gradient-to-r from-[#C084FC] to-transparent hidden lg:block"></div>
              </div>
              
              <h2 className="text-5xl md:text-6xl lg:text-8xl font-serif text-white tracking-wide leading-[1.05] max-w-xl">
                Not sure where <br className="hidden md:block" /> to go?
              </h2>
              
              <p className="text-white/50 text-sm md:text-lg font-light max-w-md leading-relaxed">
                Experience the future of travel planning. Our premium AI-driven compass maps out your next escape with unparalleled precision.
              </p>
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="group relative px-16 py-5 overflow-hidden rounded-full transition-all duration-500 hover:scale-[1.05] active:scale-95 shadow-[0_0_50px_rgba(166,120,214,0.25)] hover:shadow-[0_0_80px_rgba(166,120,214,0.5)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#A678D6] via-[#B794F4] to-[#8B5CF6]"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-white/10 blur-sm"></div>
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1500ms] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
              
              <span className="relative z-10 text-white text-sm md:text-base tracking-[0.4em] uppercase font-black drop-shadow-md">
                Start Exploring
              </span>
            </button>
            
            <p className="text-white/30 text-[10px] uppercase tracking-[0.5em] font-light">
               Exclusive Destinations & Verified Stays
            </p>
          </div>

          {/* Right: Enhanced Visual Spinner/Compass */}
          <div className="flex items-center justify-center order-1 lg:order-2">
            <div className="relative w-[min(400px,85vw)] h-[min(400px,85vw)] md:w-[550px] md:h-[550px] flex items-center justify-center">
              
              {/* Core Radial Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(166,120,214,0.15),transparent_70%)] blur-3xl"></div>
              
              {/* Rotating Compass Circle */}
              <div className="relative w-full h-full animate-[spin_100s_linear_infinite]">
                 {/* Outer Ring Highlight */}
                 <div className="absolute inset-0 rounded-full border-[2px] border-[#A678D6]/40 shadow-[0_0_60px_rgba(166,120,214,0.2)] ring-[1px] ring-white/20"></div>
                 <div className="absolute inset-[10%] rounded-full border border-[#A678D6]/20 bg-white/5 opacity-50"></div>
                 <div className="absolute inset-[25%] rounded-full border border-white/10"></div>
                 
                 {/* Brightened Compass Ticks */}
                 {[...Array(48)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`absolute top-0 left-1/2 -translate-x-1/2 bg-[#C084FC]/60 origin-[center_200px] md:origin-[center_275px] ${i % 12 === 0 ? 'w-[2.5px] h-7 bg-[#C084FC]' : 'w-[1px] h-3 opacity-40'}`}
                      style={{ transform: `translateX(-50%) rotate(${i * i * 0 + i * 7.5}deg)` }}
                    ></div>
                 ))}
                 
                 {/* Internal Compass Design */}
                 <div className="absolute inset-0 flex items-center justify-center opacity-60">
                    <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#C084FC] to-transparent"></div>
                    <div className="absolute w-[1.5px] h-full bg-gradient-to-b from-transparent via-[#C084FC] to-transparent"></div>
                 </div>
              </div>
              
              {/* Static Center Core (Needle Icon) */}
              <div className="absolute p-8 rounded-full bg-black/60 backdrop-blur-xl border border-[#A678D6]/30 shadow-[0_0_40px_rgba(166,120,214,0.3)] z-20">
                <svg className="w-12 h-12 text-[#C084FC] animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 6V12l4 2" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* The Modal */}
      <SpinnerModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default SpinExplorer;
