// src/components/common/button.jsx
import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  let baseClasses =
    "py-3 px-8 rounded-full font-bold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2";

  switch (variant) {
    case 'primary':
      baseClasses += " bg-green-500 text-white hover:bg-green-700 transform hover:-translate-y-1 focus:ring-green-500";
      break;
    case 'secondary':
      baseClasses += " bg-green-400 text-black hover:bg-green-700 transform hover:-translate-y-1 focus:ring-green-400";
      break;
    case 'outline':
      baseClasses += " border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white focus:ring-green-500";
      break;
    default:
      baseClasses += " bg-green-500 text-white hover:bg-green-700 transform hover:-translate-y-1 focus:ring-green-500";
  }

  return (
    <button
      className={`${baseClasses} ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
};

export default Button;
