import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

const locations = [
  'Hunza',
  'Shogran',
  'Nathia Gali',
  'Murree',
  'Naran',
  'Khaniyan'
];

const SpinnerModal = ({ isOpen, onClose }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const wheelRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(modalRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setWinner(null);

    const rotations = 5 + Math.floor(Math.random() * 5); // 5 to 10 full rotations
    const randomDegree = Math.floor(Math.random() * 360);
    const totalRotation = rotations * 360 + randomDegree;

    gsap.to(wheelRef.current, {
      rotation: totalRotation,
      duration: 3,
      ease: 'power4.out',
      onComplete: () => {
        setIsSpinning(false);
        const finalAngle = 360 - (randomDegree % 360);
        const segmentSize = 360 / locations.length;
        const index = Math.floor((finalAngle % 360) / segmentSize);
        setWinner(locations[index]);
      }
    });
  };

  const scrollToLocation = (loc) => {
    onClose();
    const idMap = {
      'Hunza': 'about', 
      'Shogran': 'lalazar-hotel-shogran', 
      'Nathia Gali': 'nathia-gali',
      'Murree': 'murree',
      'Naran': 'naran-luxury',
      'Khaniyan': 'riverview-khaniyan'
    };

    const element = document.getElementById(idMap[loc]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <>
      <div 
        ref={modalRef}
        className="fixed inset-0 z-[999] bg-[#0A0A0A] overflow-y-auto overflow-x-hidden flex flex-col items-center justify-start py-10"
        onClick={onClose}
      >
        {/* Full-Screen Immersive Background */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(166,120,214,0.12),transparent_70%)] blur-[100px]"></div>
          <div className="absolute -top-20 -right-20 w-[60vw] h-[60vw] bg-[#A678D6]/05 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-20 -left-20 w-[60vw] h-[60vw] bg-[#8B5CF6]/05 blur-[100px] rounded-full"></div>
        </div>

        {/* Scaling Wrapper (60% Size) */}
        <div 
          className="relative z-10 w-full flex flex-col items-center transform scale-[0.6] origin-top transition-transform duration-500"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex flex-col items-center gap-12 md:gap-16">
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute -top-4 -right-4 md:right-0 text-white/30 hover:text-white transition-all transform hover:rotate-90 duration-500 z-[1000] p-4 bg-white/5 backdrop-blur-xl rounded-full border border-white/10"
            >
              <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Heading */}
            <div className="text-center relative z-10 space-y-4 px-6 mb-4">
              <p className="text-[#A678D6] text-sm md:text-base tracking-[0.8em] font-black uppercase opacity-70">The Compass</p>
              <h3 className="text-5xl md:text-8xl font-serif text-white tracking-widest uppercase italic leading-none">Curated Journey</h3>
            </div>

            {/* Main Split Container */}
            <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-[60px] px-6 lg:px-12">
              
              {/* LEFT SIDE: Compass Spinner */}
              <div className="w-full lg:w-1/2 flex justify-center items-center">
                <div className="relative w-[450px] h-[450px] md:w-[650px] md:h-[650px] flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(166,120,214,0.2),transparent_70%)] blur-3xl scale-125"></div>
                  
                  <div ref={wheelRef} className="w-full h-full relative origin-center z-10">
                    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                      <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(166,120,214,0.4)" strokeWidth="1" className="shadow-[0_0_30px_rgba(166,120,214,0.5)]" />
                      <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(166,120,214,0.15)" strokeWidth="0.3" />
                      {locations.map((_, i) => (
                        <line 
                          key={`line-${i}`} x1="50" y1="50" x2="50" y2="4" 
                          stroke={i % 2 === 0 ? "rgba(166,120,214,0.5)" : "rgba(166,120,214,0.2)"} 
                          strokeWidth={i % 2 === 0 ? "0.5" : "0.3"} 
                          transform={`rotate(${i * (360 / locations.length)} 50 50)`} 
                        />
                      ))}
                      {locations.map((loc, i) => (
                        <g key={`label-${i}`} transform={`rotate(${i * (360 / locations.length) + (360 / locations.length / 2)} 50 50)`}>
                          <text x="50" y="15" textAnchor="middle" fill="white" fontSize="4.5" fontWeight="900" className="tracking-tighter opacity-90 uppercase" style={{ letterSpacing: '0.15em' }}>{loc}</text>
                        </g>
                      ))}
                    </svg>
                  </div>

                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-20">
                     <div className="w-6 h-12 bg-gradient-to-b from-[#A678D6] via-[#B794F4] to-transparent clip-needle shadow-[0_-10px_30px_rgba(166,120,214,0.6)]"></div>
                  </div>
                  
                  <div className="absolute inset-0 m-auto w-24 h-24 rounded-full border border-[#A678D6]/30 bg-black/90 backdrop-blur-2xl flex items-center justify-center z-30 shadow-[inset_0_0_30px_rgba(166,120,214,0.2)]">
                    <div className="relative w-4 h-4">
                      <div className="absolute inset-0 rounded-full bg-[#A678D6] animate-ping opacity-75"></div>
                      <div className="relative w-full h-full rounded-full bg-[#A678D6] shadow-[0_0_20px_#A678D6]"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE: Results Content */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-center gap-10">
                <div className="w-full flex flex-col items-center gap-8 min-h-[160px] justify-center relative z-10">
                  {!winner ? (
                    <button 
                      onClick={spin}
                      disabled={isSpinning}
                      className={`group relative px-24 py-7 overflow-hidden rounded-full transition-all duration-700 hover:scale-[1.1] active:scale-95 shadow-[0_0_50px_rgba(166,120,214,0.3)] hover:shadow-[0_0_100px_rgba(166,120,214,0.6)] ${isSpinning ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-[#A678D6] via-[#B794F4] to-[#8B5CF6]"></div>
                      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1500ms] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
                      <span className="relative z-10 text-white text-lg tracking-[0.5em] uppercase font-black">
                        {isSpinning ? 'Synchronizing...' : 'Ignite Journey'}
                      </span>
                    </button>
                  ) : (
                    <div className="flex flex-col items-center gap-10 animate-in slide-in-from-bottom-12 duration-1000">
                       <div className="text-center space-y-4">
                         <p className="text-[#A678D6] text-base uppercase tracking-[0.8em] font-black">Destined Path</p>
                         <p className="text-6xl md:text-9xl font-serif text-white tracking-[0.05em] uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] italic">{winner}</p>
                       </div>
                       <button 
                         onClick={() => scrollToLocation(winner)}
                         className="group relative px-24 py-7 overflow-hidden rounded-full transition-all duration-700 hover:scale-[1.1] active:scale-95 shadow-[0_30px_60px_rgba(166,120,214,0.4)] hover:shadow-[0_40px_100px_rgba(166,120,214,0.6)]"
                       >
                         <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#6366F1]"></div>
                         <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
                         <span className="relative z-10 text-white text-lg tracking-[0.4em] uppercase font-black text-center">
                           Embark Now
                         </span>
                       </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center gap-8 relative z-10 w-full animate-in fade-in duration-[1500ms]">
                  <p className="text-white/20 text-sm uppercase tracking-[0.4em] font-extralight">Or Select Your Own Path</p>
                  <div className="flex flex-wrap justify-center gap-4 max-w-xl">
                    {locations.map(loc => (
                       <button 
                        key={loc}
                        onClick={() => scrollToLocation(loc)}
                        className="px-8 py-4 rounded-full border border-white/5 bg-white/[0.04] backdrop-blur-xl text-sm text-white/60 uppercase tracking-[0.2em] font-medium hover:border-[#A678D6]/50 hover:bg-[#A678D6]/20 hover:text-white hover:scale-105 transition-all duration-500"
                       >
                         {loc}
                       </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          .clip-needle {
            clip-path: polygon(50% 0%, 100% 100%, 50% 80%, 0% 100%);
          }
        `}} />
      </div>
    </>,
    document.body
  );
};

export default SpinnerModal;
