import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed w-full top-0 z-50 bg-[#1E1E1E]/90 backdrop-blur-md border-b border-[#A678D6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <img 
              src="/logo.png" 
              alt="Waypoint logo" 
              className="h-[40px] w-[40px] rounded-full object-cover mr-[10px]"
            />
            <span className="text-2xl font-semibold tracking-wide text-white">Waypoint</span>
          </div>
          <div className="flex space-x-8 items-center">
            <a href="#home" className="text-white/60 hover:text-[#A678D6] transition-colors duration-200 font-medium tracking-wide text-sm">Home</a>
            <a href="#stays" className="text-white/60 hover:text-[#A678D6] transition-colors duration-200 font-medium tracking-wide text-sm">Stays</a>
            <a href="https://wa.me/923255633339?text=Hi%2C%20I%20am%20interested%20in%20Waypoint%20Luxury%20Stays" target="_blank" rel="noopener noreferrer" className="bg-[#A678D6] text-white px-6 py-2.5 rounded-full hover:bg-white hover:text-[#A678D6] transition-all duration-300 font-medium tracking-wide text-sm">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
