import React from 'react';

const About = () => {
  const sections = [
    {
      title: "What We Offer",
      content: (
        <ul className="space-y-3">
          {['Premium resort listings', 'Verified accommodations', 'Easy booking via WhatsApp', 'Personalized travel assistance'].map((item) => (
            <li key={item} className="flex items-center gap-3 text-gray-400 text-sm md:text-base font-light">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A678D6] shadow-[0_0_8px_rgba(166,120,214,0.6)]"></span>
              {item}
            </li>
          ))}
        </ul>
      )
    },
    {
      title: "Our Mission",
      content: (
        <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed">
          To redefine travel experiences by combining comfort, trust, and simplicity.
        </p>
      )
    },
    {
      title: "Locations",
      content: (
        <p className="text-[#A678D6] text-sm md:text-base font-medium tracking-wide">
          Hunza, Shogran, Naran, Nathia Gali, Murree
        </p>
      )
    }
  ];

  return (
    <section id="about" className="relative bg-[#1E1E1E] py-24 md:py-32 overflow-hidden border-t border-white/5">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Main Title & Intro */}
          <div className="lg:col-span-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-[#A678D6] mb-8">About Us</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter leading-tight">
              Waypoint — <br/><span className="text-white/40">Curated Journeys</span>
            </h3>
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-md">
              Waypoint is a curated travel platform designed to simplify your journey across Pakistan's most beautiful destinations. We bring you handpicked accommodations with a seamless booking experience.
            </p>
          </div>

          {/* Subsections Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 pt-4 lg:pt-16">
            {sections.map((section, idx) => (
              <div key={idx} className={idx === 0 ? "md:col-span-2" : ""}>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-6 flex items-center gap-4">
                  <span className="h-[1px] w-8 bg-[#A678D6]/30"></span>
                  {section.title}
                </h4>
                {section.content}
              </div>
            ))}
          </div>
        </div>

        {/* Founder Line */}
        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col items-center justify-center text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-medium">
             Founded by <span className="text-white/60">Saad Ibrar</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
