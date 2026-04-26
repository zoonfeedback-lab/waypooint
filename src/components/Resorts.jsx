import React from 'react';
import ResortSection from './ResortSection';
import { resortsData, transportData } from '../data/resorts';

const Resorts = () => {
  return (
    <div id="stays" className="bg-[#1E1E1E]">
      {resortsData.map((resort) => (
        <ResortSection key={resort.name} resort={resort} />
      ))}
      {/* Transport section — rendered with the same ResortSection component */}
      <ResortSection resort={transportData} />
    </div>
  );
};

export default Resorts;
