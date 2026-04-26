import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resortsData } from '../data/resorts';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const createWhatsAppLink = (listingName) => {
  const message = `Hi, I am interested in ${listingName}`;
  return `https://wa.me/923255633339?text=${encodeURIComponent(message)}`;
};

const ListingDetail = () => {
  const { id } = useParams();
  
  let targetListing = null;
  let parentResort = null;
  
  for (const resort of resortsData) {
    const listing = resort.listings.find((l) => l.id.toString() === id);
    if (listing) {
      targetListing = listing;
      parentResort = resort;
      break;
    }
  }

  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!targetListing) return;
    const ctx = gsap.context(() => {
      // Page entrance fade
      gsap.fromTo(pageRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });

      // Hero title
      gsap.fromTo('.detail-title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.2 });

      // Staggered scroll-reveals for content blocks
      gsap.utils.toArray('.reveal-block').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 45 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        );
      });
    }, pageRef);
    return () => ctx.revert();
  }, [targetListing]);

  if (!targetListing) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 text-center bg-[#1E1E1E]">
        <h2 className="text-3xl font-serif text-white">Listing not found</h2>
        <Link to="/" className="text-[#A678D6] mt-4 inline-block font-bold hover:underline tracking-widest uppercase text-sm">Return Home</Link>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen pt-28 pb-20 bg-[#1E1E1E] text-white" style={{ opacity: 0 }}>
      <div className="max-w-[1300px] mx-auto px-4 lg:px-8">
        
        {/* Back Navigation */}
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-sm font-bold tracking-widest uppercase text-white/50 hover:text-[#A678D6] transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            BACK TO RESORTS
          </Link>
        </div>

        {/* 1. TOP SECTION (HERO) */}
        <div className="mb-12 detail-title" style={{ opacity: 0 }}>
          <h1 className="text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight">
            {parentResort.name} <span className="text-[#A678D6] font-light">—</span> {targetListing.title}
          </h1>
        </div>

        {/* 2. MAIN INFO SECTION (2 COLUMN) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20 reveal-block" style={{ opacity: 0 }}>
          <div className="lg:col-span-8">
            <div className="w-full h-[50vh] md:h-[65vh] rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.10)]">
              <img src={targetListing.image} alt={targetListing.title} className="w-full h-full object-cover" />
            </div>
          </div>
          
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div className="bg-[#2A2A2A] rounded-[24px] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.2)] border border-[#A678D6]/15">
              
              <div className="mb-8 pb-8 border-b border-white/10">
                <p className="text-xs font-black tracking-[0.3em] text-[#A678D6] uppercase mb-2">Location</p>
                <p className="text-xl text-white">{parentResort.name} Property</p>
              </div>

              <div className="mb-8 pb-8 border-b border-white/10 flex gap-10">
                <div>
                  <p className="text-xs font-black tracking-[0.3em] text-[#A678D6] uppercase mb-2">Bedrooms</p>
                  <p className="text-xl text-white">{targetListing.bedrooms} Bed</p>
                </div>
                <div>
                  <p className="text-xs font-black tracking-[0.3em] text-[#A678D6] uppercase mb-2">Bathrooms</p>
                  <p className="text-xl text-white">{targetListing.bathrooms} Bath</p>
                </div>
              </div>

              <p className="text-base text-white/50 font-light leading-relaxed">
                A pristine luxury accommodation designed for utmost comfort and unmatched elegance.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          <div className="lg:col-span-2 space-y-16">
            
            {/* 3. ABOUT */}
            <div className="reveal-block" style={{ opacity: 0 }}>
              <h2 className="text-3xl font-serif text-white mb-5">About the Residence</h2>
              <p className="text-xl text-white/60 font-light leading-relaxed">
                {targetListing.description}
              </p>
            </div>

            {/* 4. CHECK-IN / CHECK-OUT */}
            <div className="reveal-block" style={{ opacity: 0 }}>
              <h2 className="text-3xl font-serif text-white mb-6">Stay Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-[#2A2A2A] p-8 rounded-[20px] border border-[#A678D6]/15 shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                  <p className="text-xs font-black tracking-[0.3em] text-[#A678D6] uppercase mb-3">Check In</p>
                  <p className="text-3xl text-white font-serif mb-3">3:00 PM</p>
                  <p className="text-white/50 text-sm leading-relaxed">Please notify us in advance if you require an early check-in so we can prepare your residence.</p>
                </div>
                <div className="bg-[#2A2A2A] p-8 rounded-[20px] border border-[#A678D6]/15 shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                  <p className="text-xs font-black tracking-[0.3em] text-[#A678D6] uppercase mb-3">Check Out</p>
                  <p className="text-3xl text-white font-serif mb-3">12:00 PM</p>
                  <p className="text-white/50 text-sm leading-relaxed">Late checkout is subject to availability and may incur an additional charge.</p>
                </div>
              </div>
            </div>

            {/* 5 & 6. FEATURES & AMENITIES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 reveal-block" style={{ opacity: 0 }}>
              <div>
                <h2 className="text-3xl font-serif text-white mb-6">Features</h2>
                <ul className="space-y-4">
                  {targetListing.features.map(feature => (
                    <li key={feature} className="flex items-center text-white/70 text-base">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#A678D6] mr-4 shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-3xl font-serif text-white mb-6">Amenities</h2>
                <ul className="space-y-4">
                  {targetListing.amenities.map(amenity => (
                    <li key={amenity} className="flex items-center text-white/70 text-base">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#A678D6] mr-4 shrink-0"></div>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 7. GALLERY */}
            <div className="reveal-block" style={{ opacity: 0 }}>
              <h2 className="text-3xl font-serif text-white mb-8">Detailed Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {targetListing.gallery.map((imgSrc, i) => (
                  <div key={i} className="rounded-[20px] overflow-hidden aspect-[4/3] shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                    <img src={imgSrc} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* 8. Sticky Sidebar — WHATSAPP */}
          <div className="lg:col-span-1">
            <div className="sticky top-[120px] bg-[#2A2A2A] rounded-[32px] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-[#A678D6]/15">
              <h3 className="text-3xl font-serif text-white mb-4">Interested?</h3>
              <p className="text-white/55 mb-8 font-light leading-relaxed">Reach out to our concierge team directly over WhatsApp. We'll provide real-time availability and confirm all booking details.</p>
              
              <a 
                href={createWhatsAppLink(`${parentResort.name} ${targetListing.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#A678D6] hover:bg-white hover:text-[#A678D6] text-white px-8 py-5 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 text-sm tracking-wide"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.437-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                INQUIRE ON WHATSAPP
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
