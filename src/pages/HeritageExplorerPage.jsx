import React from 'react';
import TribeCard from '../components/specific/TribeCard';
import tribesData from '../data/tribes';

const HeritageExplorerPage = () => {
  return (
    <div className="bg-gradient-to-b from-white via-yellow-50 to-white py-20 px-6">
   
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-green-900 mb-4 tracking-wide">
          Explore Your Heritage
        </h2>
        <div className="mx-auto w-24 h-1 bg-yellow-500 rounded-full mb-6"></div>
        <p className="text-gray-700 text-lg leading-relaxed">
          Dive into the rich histories, unique customs, and vibrant arts of Nigeria's diverse tribes.
        </p>
      </div>

      
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {tribesData.map(tribe => (
          <div
            key={tribe.id}
            className="transform transition duration-300 hover:scale-105 hover:shadow-xl"
          >
            <TribeCard tribe={tribe} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeritageExplorerPage;
