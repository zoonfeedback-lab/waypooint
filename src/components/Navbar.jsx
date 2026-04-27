import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-[#1E1E1E]/90 backdrop-blur-md border-b border-[#A678D6]/20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Waypoint logo" 
              className="h-[40px] w-auto rounded-full object-cover"
            />
            <span className="text-2xl font-semibold tracking-wide text-white flex-shrink-0">Waypoint</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="text-white/60 hover:text-[#A678D6] transition-colors duration-200 font-medium tracking-wide text-sm">Home</a>
            <a href="#stays" className="text-white/60 hover:text-[#A678D6] transition-colors duration-200 font-medium tracking-wide text-sm">Stays</a>
            <a href="https://wa.me/923255633339?text=Hi%2C%20I%20am%20interested%20in%20Waypoint%20Luxury%20Stays" target="_blank" rel="noopener noreferrer" className="bg-[#A678D6] text-white px-6 py-2.5 rounded-full hover:bg-white hover:text-[#A678D6] transition-all duration-300 font-medium tracking-wide text-sm">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#A678D6] transition-colors duration-200 focus:outline-none"
              aria-label="Toggle menu"
            >
              <span className="text-3xl leading-none">{isOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} md:hidden bg-[#1E1E1E]/95 border-b border-[#A678D6]/20 overflow-hidden transition-all duration-300 ease-in-out px-4 rounded-b-2xl`}>
        <div className="py-6 space-y-6 flex flex-col items-center">
          <a 
            href="#home" 
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-[#A678D6] text-lg font-medium transition-colors duration-200"
          >
            Home
          </a>
          <a 
            href="#stays" 
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-[#A678D6] text-lg font-medium transition-colors duration-200"
          >
            Stays
          </a>
          <a 
            href="https://wa.me/923255633339?text=Hi%2C%20I%20am%20interested%20in%20Waypoint%20Luxury%20Stays" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="bg-[#A678D6] text-white px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-300 hover:bg-white hover:text-[#A678D6]"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
