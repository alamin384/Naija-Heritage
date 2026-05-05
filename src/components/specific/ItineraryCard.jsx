import React from 'react';

const ItineraryCard = ({ day, title, location, description, image, duration, tags }) => {
  return (
    <div className="mb-6 p-6 border rounded-lg shadow-md bg-white">
      <div className="flex flex-col md:flex-row items-start md:items-center">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full md:w-40 h-32 object-cover rounded-lg mr-4 mb-4 md:mb-0"
          />
        )}

        <div className="flex-1">
          <h4 className="text-lg font-bold text-green-600">{day} – {title}</h4>
          <p className="text-gray-700 mt-1">{description}</p>
          <p className="text-sm text-gray-500 mt-2">
            📍 {location} | ⏳ {duration}
          </p>
          {tags && (
            <div className="mt-2 flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItineraryCard;
