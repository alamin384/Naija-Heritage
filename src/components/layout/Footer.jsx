
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-auto">
      <div className="container mx-auto px-6 text-center space-y-4">
       
        <h3 className="text-2xl font-semibold text-green-400">Roots Discovery</h3>

        <div className="space-x-6 text-sm text-gray-400">
          <Link to="/explore" className="hover:text-green-400 transition">Explore</Link>
          <Link to="/planner" className="hover:text-green-400 transition">Planner</Link>
          <Link to="/guides" className="hover:text-green-400 transition">Guides</Link>
          <Link to="/about" className="hover:text-green-400 transition">About</Link>
        </div>

        
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Roots Discovery. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
