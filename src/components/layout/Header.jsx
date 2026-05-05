
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow-lg py-4 px-6 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        
        <Link to="/" className="text-2xl font-bold text-green-700 tracking-wide">
  Naija Heritage Hub
</Link>

        
        <nav className="space-x-6 text-gray-600 font-medium text-base">
  <Link to="/explore" className="hover:text-green-700 transition">Explore</Link>
  <Link to="/planner" className="hover:text-green-700 transition">Planner</Link>
  <Link to="/guides" className="hover:text-green-700 transition">Guides</Link>
  <Link to="/about" className="hover:text-green-700 transition">About</Link>
</nav>
      </div>
    </header>
  );
};

export default Header;
