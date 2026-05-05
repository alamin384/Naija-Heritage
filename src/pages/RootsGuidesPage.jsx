import React from 'react';
import GuideCard from '../components/specific/GuideCard';
import guidesData from '../data/guides';

const RootsGuidesPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 via-white to-gray-100 py-20 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
       
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-6 text-gray-800">
          🌿 Root Guides
        </h2>

        
        <p className="text-center text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Meet our conceptual cultural experts – imaginative profiles created to help guide you
          through the depths of Nigerian culture and heritage.
        </p>

        {/* Guide Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {guidesData.map(guide => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RootsGuidesPage;
