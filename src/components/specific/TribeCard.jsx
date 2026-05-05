import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/card';

const TribeCard = ({ tribe }) => {
  return (
    <Link to={`/explore/${tribe.id}`} className="block">
      <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-white border border-yellow-100">
      
        <div className="overflow-hidden h-48 relative">
          <img
            src={tribe.imageUrl}
            alt={tribe.name}
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
          />

       
          <div className="absolute inset-0 bg-black/10 backdrop-blur-sm opacity-0 hover:opacity-10 transition-opacity duration-300"></div>
        </div>

        
        <div className="p-5">
          <h3 className="text-2xl font-bold text-green-900 mb-1 tracking-wide">
            {tribe.name}
          </h3>
          <p className="text-gray-600 text-sm leading-snug">{tribe.tagline}</p>
        </div>
      </Card>
    </Link>
  );
};

export default TribeCard;
