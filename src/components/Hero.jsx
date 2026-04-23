import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-24 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
      {/* Decorative background blob */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col items-start">
        <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold tracking-wider mb-6">
          AVAILABLE FOR HIRE
        </span>
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight sm:text-7xl mb-4">
          Gopal Singh
        </h1>
        <h2 className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-bold mb-6">
          Full-Stack Developer
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl leading-relaxed mb-10">
          Computer Science graduate skilled in Python, Django, and full-stack development with hands-on experience building scalable web applications and REST APIs. Strong foundation in data structures, problem-solving, and cloud-based deployment using AWS.
        </p>
        
        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <a href="mailto:gop305al@gmail.com" className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-full hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
            <Mail size={18} /> gop305al@gmail.com
          </a>
          <a href="tel:+919391682329" className="flex items-center gap-2 px-5 py-2.5 bg-white text-gray-800 border border-gray-200 rounded-full hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <Phone size={18} /> +91-9391682329
          </a>
          <a href="https://www.linkedin.com/in/gopal-singh-a62444242" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white text-gray-800 border border-gray-200 rounded-full hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <FaLinkedin size={18} /> LinkedIn
          </a>
          <a href="https://github.com/gop305al" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white text-gray-800 border border-gray-200 rounded-full hover:border-gray-300 hover:bg-gray-50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <FaGithub size={18} /> GitHub
          </a>
        </div>
      </div>
    </header>
  );
};

export default Hero;