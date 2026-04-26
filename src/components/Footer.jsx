import React from 'react';

const Footer = () => {
  const socialIcons = [
    { 
      name: 'WhatsApp', 
      href: 'https://wa.me/923255633339', 
      label: 'Visit our WhatsApp',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.437-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      )
    },
    { 
      name: 'Facebook', 
      href: 'https://www.facebook.com/profile.php?id=100094705735664#', 
      label: 'Visit our Facebook',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    { 
      name: 'Instagram', 
      href: 'https://www.instagram.com/waypoint.pk/', 
      label: 'Visit our Instagram',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    { 
      name: 'Airbnb', 
      href: '#', 
      label: 'Visit our Airbnb',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 1.831c-.347 0-.68.12-1.047.387-1.12.827-2.614 1.947-4.48 4.387-2.454 3.2-3.64 5.92-3.64 8.706 0 4.147 3.227 5.707 6.16 5.707 1.453 0 2.253-.307 3.007-1.066.754.76 1.554 1.066 3.007 1.066 2.933 0 6.16-1.56 6.16-5.707 0-2.786-1.187-5.506-3.64-8.706-1.867-2.44-3.36-3.56-4.48-4.387-.367-.267-.7-.387-1.047-.387zm0 2.453c.187 0 .347.054.56.2.827.6 2.054 1.547 3.654 3.64 2.12 2.76 3.12 5 3.12 7.306 0 2.374-1.627 3.254-3.667 3.254-1.013 0-1.747-.333-2.347-.933a3.593 3.593 0 01-.133-.147l-.107-.12c-.227-.253-.453-.52-.733-.787.28-.267.507-.533.733-.786l.107-.12c.04-.047.087-.1.133-.147.6-.6 1.334-.933 2.347-.933 1.013 0 1.92.333 2.507.933.107.107.413.413.16.893s-.76.547-.98.327c-.2-.2-.587-.413-1.067-.413-.48 0-.96.254-1.347.64l-.08.08c-.187.187-.36.387-.56.613-.107.12-.227.24-.347.36-.12-.12-.24-.24-.347-.36-.2-.227-.373-.427-.56-.613l-.08-.08c-.387-.386-.867-.64-1.347-.64-.48 0-.867.213-1.067.413-.253.22-.093.153.16-.327s.053-.786.16-.893c.587-.6 1.494-.933 2.507-.933 1.013 0 1.747.333 2.347.933.046.047.093.1.133.147l.107.12c.227.253.453.52.733.786-.28.267-.506.534-.733.787l-.107.12c-.04.047-.087.1-.133.147-.6.6-1.334.933-2.347.933-2.04 0-3.667-.88-3.667-3.254 0-2.306 1-4.546 3.12-7.306.4-.52.827-.96 1.32-1.387.494.427.92.867 1.32 1.387 1.6 2.093 2.827 3.04 3.654 3.64.213.147.373.2.56.2z"/>
        </svg>
      )
    },
    { 
      name: 'Booking.com', 
      href: '#', 
      label: 'Visit our Booking.com',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M0 0v24h24v-24h-24zm18.3 16.5h-12.6v-9h4.3c1.4 0 2 .4 2 1.3 0 .7-.4 1.1-.9 1.2v.1c.7.1 1.2.6 1.2 1.4 0 1.1-.9 1.7-2.3 1.7h-1.7v-1.1h1.7c.6 0 .9-.3.9-.7s-.3-.7-.9-.7h-2.1v4.8h1.1v-1.9h2.2c.6 0 1 .3 1 .7s-.4.8-1 1.1h4.8v-8.9h2.3v9z"/>
        </svg>
      )
    }
  ];

  return (
    <footer className="relative bg-[#121212] pt-24 pb-12 rounded-t-[40px] md:rounded-t-[60px] shadow-[0_-20px_50px_rgba(0,0,0,0.4)] z-50 mt-20">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-12">
          
          {/* 1. BRAND */}
          <div className="flex flex-col">
            <div className="flex items-center mb-6">
              <img 
                src="/logo.png" 
                alt="Waypoint logo" 
                className="h-[50px] w-[50px] rounded-full object-cover mr-[10px]"
              />
              <h2 className="text-3xl font-bold text-white tracking-tighter">Waypoint</h2>
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-[240px]">
              Elevating the art of travel through meticulously curated mountain residences across Pakistan.
            </p>
          </div>

          {/* 2. QUICK LINKS */}
          <div className="flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A678D6] mb-8">Navigation</h3>
            <ul className="space-y-4">
              {['Home', 'Stays', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-gray-300 hover:text-[#A678D6] transition-all duration-300 transform hover:translate-x-2 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. CONTACT */}
          <div className="flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A678D6] mb-8">Reservations</h3>
            <p className="text-sm text-gray-400 mb-6 font-light">Available 24/7 for concierge support and bookings.</p>
            <a 
              href="https://wa.me/923255633339?text=Hi%2C%20I%20am%20interested%20in%20Waypoint%20Luxury%20Stays"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#A678D6] hover:bg-white hover:text-[#A678D6] text-white px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-[0_10px_20px_rgba(166,120,214,0.2)] hover:shadow-[0_15px_30px_rgba(166,120,214,0.3)] hover:-translate-y-1 active:scale-95 gap-2 text-xs tracking-wider"
            >
              CHAT ON WHATSAPP
            </a>
          </div>

          {/* 4. PLATFORMS */}
          <div className="flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A678D6] mb-8">Find us on</h3>
            <div className="flex flex-row items-center gap-[12px]">
              {socialIcons.map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[42px] h-[42px] rounded-[12px] bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-[#A678D6] hover:border-[#A678D6]/30 hover:bg-[#A678D6]/15 hover:shadow-[0_0_20px_rgba(166,120,214,0.1)] transition-all duration-300 group"
                  aria-label={social.label}
                  title={social.name}
                >
                  <div className="transform transition-transform duration-300 group-hover:scale-110">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">
            © 2026 Waypoint Luxury Stays. Defined by excellence.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-gray-500 hover:text-[#A678D6] transition-colors">Privacy</a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-gray-500 hover:text-[#A678D6] transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
