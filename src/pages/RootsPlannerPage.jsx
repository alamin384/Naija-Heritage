
import React, { useState } from 'react';
import itinerariesData from '../data/itineraries'; 
import Button from '../components/common/button'; 
import Card from '../components/common/card'; 
import ItineraryCard from '../components/specific/ItineraryCard'; 


const RootsPlannerPage = () => {
  
  const [interest, setInterest] = useState('history');
 
  const [itinerary, setItinerary] = useState(null);

 
  const generateItinerary = () => {
    
    setItinerary(itinerariesData[interest]);
  };

  return (
    <div className="bg-gray-100 py-16 min-h-screen-minus-header-footer flex items-center justify-center">
      <div className="container mx-auto px-6">
        
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">My Roots Journey Planner</h2>
        
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Answer a few questions to receive a conceptual sample itinerary tailored to your interests.
        </p>

        
        <Card className="p-8 max-w-3xl mx-auto shadow-lg">
          <form>
            <div className="mb-6">
              <label htmlFor="interest" className="block text-gray-700 font-semibold mb-2">
                What cultural aspects interest you most?
              </label>
              
              
              <select
                id="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="history">History & Heritage</option>
                <option value="food">Food & Cuisine</option>
                <option value="art">Art & Traditions</option>
              </select>
            </div>
            
            
            <Button onClick={generateItinerary} className="w-full">
              Generate My Journey
            </Button>
          </form>
        </Card>

        
        {itinerary && (
          <div className="mt-12">
            <Card className="p-8 max-w-3xl mx-auto shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Sample Itinerary</h3>
              
              {itinerary.map((day, index) => (
               <ItineraryCard key={index} {...day} />

              ))}
              <p className="mt-6 text-sm text-gray-500">
                *This is a conceptual itinerary to inspire your journey and is not a real travel plan.
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default RootsPlannerPage;
