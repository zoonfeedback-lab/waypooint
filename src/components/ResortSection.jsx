import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const createWhatsAppLink = (listingName) => {
  const message = `Hi, I am interested in ${listingName}`;
  return `https://wa.me/923255633339?text=${encodeURIComponent(message)}`;
};

const ResortSection = ({ resort }) => {
  const { name, image, description, listings, isTransport } = resort;
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const bgImageRef = useRef(null);

  const [isMobile, setIsMobile] = React.useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const ctx = gsap.context(() => {
      // Parallax on the hero background image
      if (bgImageRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Scroll-reveal each listing card
      gsap.utils.toArray('.listing-card', sectionRef.current).forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <div 
      ref={sectionRef}
      id={name.replace(/\s+/g, '-').toLowerCase()}
      className="resort-section relative w-full max-w-[1300px] mx-auto my-12 lg:my-[100px] px-4 lg:px-8"
      style={!isMobile ? { height: `calc((100vh - 80px) * ${listings.length + 1})` } : { height: 'auto' }}
    >
      {/* Sticky Background */}
      <div className="sticky-bg relative lg:sticky top-[80px] h-[300px] lg:h-[calc(100vh-80px)] w-full rounded-[24px] lg:rounded-[32px] overflow-hidden z-0 shadow-[0_0_50px_rgba(0,0,0,0.15)] bg-black mb-8 lg:mb-0">
        <div 
          ref={bgImageRef}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url('${image}')`, top: '-15%', bottom: '-15%', height: '130%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 lg:bg-black/50 to-transparent lg:backdrop-blur-[2px]"></div>
        
        {/* Fixed Resort Identity */}
        <div className="absolute inset-0 z-50 flex flex-col p-6 lg:p-0 lg:top-[8vh] lg:left-[5vw] pointer-events-none lg:pr-4">
          
          {/* Mobile Badge - Task 3 */}
          <div className="flex justify-end lg:hidden">
            <span className="bg-[#A678D6] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg">
              {listings.length} Stays Available
            </span>
          </div>

          <div className="mt-auto lg:mt-0 animate-fade-in-up flex flex-col items-start gap-1 lg:gap-0">
            <p className="text-white/70 text-[10px] lg:text-xs font-bold tracking-[.3em] lg:tracking-[0.4em] uppercase">
              {description}
            </p>
            <h2 className="text-white text-3xl lg:text-7xl font-serif tracking-tight leading-none mb-2 lg:mb-0">
              {name}
            </h2>

            {/* Mobile Mini Preview - Task 4 */}
            <p className="lg:hidden text-white/50 text-[11px] font-light tracking-wide mb-6">
              {listings.slice(0, 3).map(l => l.title.split(' ').pop()).join(' · ')}
            </p>

            {/* Mobile CTA - Task 5 */}
            <button 
              onClick={(e) => {
                e.preventDefault();
                const listingSection = document.getElementById(`listings-${name.replace(/\s+/g, '-').toLowerCase()}`);
                if (listingSection) {
                  listingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="lg:hidden pointer-events-auto w-full bg-white text-black text-[11px] font-bold py-4 rounded-xl shadow-2xl active:scale-95 transition-transform uppercase tracking-widest"
            >
              View {name} Stays
            </button>
          </div>
        </div>
      </div>

      {/* Listings Container */}
      <div id={`listings-${name.replace(/\s+/g, '-').toLowerCase()}`} className="listings relative z-40 w-full">
        <div className="flex flex-col gap-8 lg:gap-0">
          {listings.map((item, index) => {
            const num = (index + 1).toString().padStart(2, '0');
            return (
              <section 
                key={item.id || item.title} 
                className="listing relative lg:sticky top-[80px] w-full h-auto lg:h-[calc(100vh-80px)] flex items-center justify-center p-0 lg:p-10"
              >
                {/* listing-card class is the GSAP scroll-reveal target */}
                <div 
                  onClick={() => {
                    if (isTransport) {
                      window.open(createWhatsAppLink(`${name} ${item.title}`), '_blank');
                    } else {
                      navigate(`/listing/${item.id}`);
                    }
                  }}
                  className="listing-card bg-[#2A2A2A] rounded-[24px] lg:rounded-[40px] lg:overflow-hidden overflow-visible shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-[#A678D6]/15 w-full max-w-[1240px] grid grid-cols-1 lg:grid-cols-2 transition-all duration-700 hover:shadow-[0_30px_80px_rgba(166,120,214,0.2)] group cursor-pointer border-opacity-20 hover:border-[#A678D6]/40 will-change-transform"
                  style={{ opacity: 0 }} // start hidden; GSAP reveals
                >
                   {/* Imagery Panel - Image FIRST on mobile */}
                   <div className="relative h-[250px] sm:h-[350px] lg:h-full overflow-hidden order-1 lg:order-2">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-110 will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/60 lg:from-[#2A2A2A] via-transparent to-transparent"></div>
                  </div>

                  {/* Content Panel - Text SECOND on mobile */}
                  <div className="p-8 lg:p-20 flex flex-col justify-center bg-[#2A2A2A] order-2 lg:order-1">
                    <span className="text-[10px] lg:text-xs font-black tracking-[0.3em] text-[#A678D6] uppercase mb-4 lg:mb-6">
                      {isTransport ? 'TRANSFER' : 'RESIDENCE'} {num}
                    </span>
                    
                    <h3 className="text-3xl lg:text-5xl font-bold text-white mb-4 lg:mb-6 leading-tight tracking-tighter">
                      {item.title}
                    </h3>
                    
                    <p className="text-sm lg:text-base text-gray-400 leading-relaxed max-w-md mb-8 lg:mb-12 font-light">
                      {item.description}
                    </p>

                    <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                       <a 
                        href={createWhatsAppLink(`${name} ${item.title}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="bg-[#A678D6] hover:bg-white hover:text-[#A678D6] text-white px-10 py-5 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 text-[10px] lg:text-xs tracking-wider w-full lg:w-auto"
                      >
                         <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.437-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                          INQUIRE
                        </a>
                      <div className="hidden lg:block h-[1px] flex-grow bg-[#A678D6] opacity-20"></div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResortSection;
