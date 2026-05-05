
import React from 'react';


const card = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${className}`}
    >
      {children}
    </div>
  );
};

export default card;
