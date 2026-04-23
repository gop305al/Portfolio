import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  // State to manage the mobile menu open/close status
  const [isOpen, setIsOpen] = useState(false);

  // Helper function to close the menu when a link is clicked
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100 transition-all">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center relative">
        
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="font-extrabold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-80 transition">
          GS.
        </Link>

        {/* Desktop Menu (Hidden on mobile) */}
        <div className="space-x-8 hidden sm:flex text-sm font-semibold text-gray-600">
          <Link to="/" className="hover:text-blue-600 transition duration-300">About</Link>
          <Link to="/skills" className="hover:text-blue-600 transition duration-300">Skills</Link>
          <Link to="/projects" className="hover:text-blue-600 transition duration-300">Projects</Link>
          <Link to="/education" className="hover:text-blue-600 transition duration-300">Education</Link>
        </div>

        {/* Mobile Menu Toggle Button (Hidden on desktop) */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="sm:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {/* The menu slides down gracefully when isOpen is true */}
      <div 
        className={`sm:hidden absolute w-full bg-white/95 backdrop-blur-lg border-b border-gray-100 shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-64 opacity-100 py-4' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="flex flex-col px-4 space-y-4 text-center font-semibold text-gray-700">
          <Link to="/" onClick={closeMenu} className="block hover:text-blue-600 transition-colors">
            About
          </Link>
          <Link to="/skills" onClick={closeMenu} className="block hover:text-blue-600 transition-colors">
            Skills
          </Link>
          <Link to="/projects" onClick={closeMenu} className="block hover:text-blue-600 transition-colors">
            Projects
          </Link>
          <Link to="/education" onClick={closeMenu} className="block hover:text-blue-600 transition-colors">
            Education
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;