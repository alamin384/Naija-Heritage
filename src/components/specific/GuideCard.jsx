import React from 'react';

const GuideCard = ({ guide }) => {
  
  const getInitials = (name) => {
    if (!name) return '';
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 text-center flex flex-col items-center">
      
      
      {guide.imageUrl ? (
        <img
          src={guide.imageUrl}
          alt={guide.name}
          className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shadow-sm mb-4"
        />
      ) : (
        <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gray-300 flex items-center justify-center text-xl font-bold text-gray-700 mb-4 shadow-sm">
          {getInitials(guide.name)}
        </div>
      )}

      
      <h3 className="text-lg md:text-xl font-semibold text-gray-900">
        {guide.title ? `${guide.title} ${guide.name}` : guide.name}
      </h3>

      
      {guide.tribe && guide.region && (
        <p className="text-xs text-gray-500 mb-1">
          {guide.tribe} • {guide.region}
        </p>
      )}

      
      <p className="text-sm text-primary italic mb-3">{guide.specialty}</p>

      
      {guide.highlight && (
        <p className="text-sm text-amber-700 font-medium mb-3">
          “{guide.highlight.replace(/['"]+/g, '')}”
        </p>
      )}

      
      <p className="text-sm text-gray-600 leading-relaxed mb-3">{guide.bio}</p>

      
      {guide.experienceYears && (
        <p className="text-xs text-gray-400">Experience: {guide.experienceYears}+ years</p>
      )}

      
      {guide.socials && (
        <div className="flex space-x-3 mt-3">
          {guide.socials.twitter && (
            <a
              href={`https://twitter.com/${guide.socials.twitter.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline text-xs"
            >
              Twitter
            </a>
          )}
          {guide.socials.instagram && (
            <a
              href={`https://instagram.com/${guide.socials.instagram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:underline text-xs"
            >
              Instagram
            </a>
          )}
          {guide.socials.facebook && (
            <a
              href={guide.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline text-xs"
            >
              Facebook
            </a>
          )}
          {guide.socials.website && (
            <a
              href={guide.socials.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:underline text-xs"
            >
              Website
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default GuideCard;
