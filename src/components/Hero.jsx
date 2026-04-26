import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const titleRef  = useRef(null);
  const subtitleRef = useRef(null);
  const btnRef    = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(titleRef.current,    { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.1 })
      .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.5')
      .fromTo(btnRef.current,      { opacity: 0, y: 20, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.7 }, '-=0.4');
  }, []);

  return (
    <section id="home" className="pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto w-full">
      <div 
        className="relative w-full h-[75vh] min-h-[600px] rounded-[25px] overflow-hidden group flex flex-col justify-end shadow-2xl"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[2000ms] ease-out group-hover:scale-105"
          style={{ backgroundImage: "url('/hero-bg.png')" }}
        ></div>

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"></div>

        {/* Content */}
        <div className="relative z-10 w-full p-8 sm:p-12 md:p-16 flex flex-col justify-end items-start h-full pb-8 sm:pb-12 md:pb-16 pt-32">
          <div className="max-w-3xl mb-8">
            <h1
              ref={titleRef}
              style={{ opacity: 0 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-tight tracking-wide drop-shadow-lg"
            >
              Our residence,<br />
              <span ref={subtitleRef} style={{ opacity: 0 }} className="font-light italic text-white/90">your home from home.</span>
            </h1>
          </div>
          
          {/* Circular Scroll Down Button */}
          <a 
            ref={btnRef}
            href="#stays" 
            style={{ opacity: 0 }}
            className="flex shrink-0 w-16 h-16 rounded-full border border-white/40 bg-white/10 backdrop-blur-md items-center justify-center text-white hover:bg-white hover:text-[#A678D6] transition-all duration-300 hover:scale-105 z-20"
            aria-label="Scroll to properties"
          >
            <svg 
              className="w-6 h-6 animate-bounce" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
