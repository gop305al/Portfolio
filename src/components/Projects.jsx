import React from 'react';
import { Briefcase, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  return (
    <section>
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-purple-100 rounded-xl">
          <Briefcase className="text-purple-600" size={24} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Featured Projects</h2>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* E-Commerce Project */}
        <div className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-2xl hover:border-purple-100 transition-all duration-500">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                E-Commerce Web Application
              </h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {['HTML','CSS','JavaScript', 'Python', 'Django', 'MySQL'].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-lg group-hover:bg-purple-50 group-hover:text-purple-700 transition-colors">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <a href="https://github.com/gop305al" target="_blank" rel="noreferrer" className="hidden sm:flex items-center gap-1 text-sm font-bold text-gray-400 hover:text-purple-600 transition-colors mt-2 md:mt-0">
              View Code <ArrowUpRight size={16} />
            </a>
          </div>
          <ul className="space-y-3 text-gray-600 leading-relaxed">
            <li className="flex gap-3"><span className="text-purple-500 mt-1">▹</span> Built an e-commerce platform with an authentication and cart system supporting 100+ users.</li>
            <li className="flex gap-3"><span className="text-purple-500 mt-1">▹</span> Implemented user authentication using Django's built-in system.</li>
            <li className="flex gap-3"><span className="text-purple-500 mt-1">▹</span> Created dynamic product listing and detail pages pulling data from a MySQL database.</li>
            <li className="flex gap-3"><span className="text-purple-500 mt-1">▹</span> Built shopping cart functionality including add, remove, update quantities, and checkout.</li>
          </ul>
        </div>

        {/* Portfolio Project */}
        <div className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-2xl hover:border-blue-100 transition-all duration-500">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                Personal Portfolio Website
              </h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {['React.js', 'Tailwind CSS'].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-lg group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <a href="https://github.com/gop305al" target="_blank" rel="noreferrer" className="hidden sm:flex items-center gap-1 text-sm font-bold text-gray-400 hover:text-blue-600 transition-colors mt-2 md:mt-0">
              View Code <ArrowUpRight size={16} />
            </a>
          </div>
          <ul className="space-y-3 text-gray-600 leading-relaxed">
            <li className="flex gap-3"><span className="text-blue-500 mt-1">▹</span> Developed a responsive personal portfolio website using React.js to showcase projects.</li>
            <li className="flex gap-3"><span className="text-blue-500 mt-1">▹</span> Integrated a REST API utilizing Django for handling and storing contact form submissions.</li>
            <li className="flex gap-3"><span className="text-blue-500 mt-1">▹</span> Optimized overall performance and mobile responsiveness for a premium user experience.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;