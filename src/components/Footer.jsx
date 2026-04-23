import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 text-center mt-12">
      <p>© {new Date().getFullYear()} Gopal Singh. All rights reserved.</p>
      <p className="text-sm mt-2">Built with React & Tailwind CSS.</p>
    </footer>
  );
};

export default Footer;