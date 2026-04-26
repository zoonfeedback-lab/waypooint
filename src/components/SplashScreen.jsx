import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const SplashScreen = () => {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const sloganRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial state
    gsap.set([logoRef.current, textRef.current, sloganRef.current], { opacity: 0 });
    gsap.set(logoRef.current, { scale: 0.8 });

    // Animation sequence
    tl.to(logoRef.current, { 
      opacity: 1, 
      scale: 1, 
      duration: 1.2, 
      ease: 'power3.out' 
    })
    .to(textRef.current, { 
      opacity: 1, 
      y: 0, 
      duration: 0.8, 
      startAt: { y: 20 },
      ease: 'power2.out' 
    }, '-=0.6')
    .to(sloganRef.current, { 
      opacity: 0.6, 
      y: 0, 
      duration: 0.8, 
      startAt: { y: 10 },
      ease: 'power2.out' 
    }, '-=0.4')
    .to({}, { duration: 1.5 }); // Display time

    // Continuous pulse animation
    gsap.to(logoRef.current, {
      boxShadow: '0 0 30px rgba(166, 120, 214, 0.4)',
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: 'sine.inOut'
    });

    return () => {
      tl.kill();
      gsap.killTweensOf(logoRef.current);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B0B0F]"
    >
      <div className="relative mb-8">
        <img 
          ref={logoRef}
          src="/logo.png" 
          alt="Waypoint Logo" 
          className="w-32 h-32 rounded-full object-cover shadow-2xl border border-white/10"
        />
      </div>
      
      <div className="text-center">
        <h1 
          ref={textRef}
          className="text-4xl md:text-5xl font-bold text-white tracking-[0.2em] uppercase mb-2"
        >
          Waypoint
        </h1>
        <p 
          ref={sloganRef}
          className="text-sm md:text-base text-white/40 tracking-[0.4em] uppercase font-light"
        >
          Click Your Destinations
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
