import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SpinExplorer from './components/SpinExplorer';
import Resorts from './components/Resorts';
import ListingDetail from './pages/ListingDetail';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';

const Home = () => (
  <main>
    <Hero />
    <SpinExplorer />
    <Resorts />
    <Footer />
  </main>
);

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      {showSplash ? (
        <SplashScreen />
      ) : (
        <div className="min-h-screen font-sans bg-[#1E1E1E]">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listing/:id" element={<ListingDetail />} />
          </Routes>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
