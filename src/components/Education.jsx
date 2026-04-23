import React from 'react';
import { BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section id="education">
      <div className="flex items-center gap-2 mb-8">
        <BookOpen className="text-blue-600" size={24} />
        <h2 className="text-2xl font-bold text-gray-900">Education</h2>
      </div>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-600">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-900">B.Tech in Computer Science</h3>
            <p className="text-gray-600 mt-1">DRK Institute of Science and Technology</p>
          </div>
          <div className="mt-4 sm:mt-0 text-left sm:text-right">
            <span className="block font-semibold text-gray-900">Graduation: 2025</span>
            <span className="block text-blue-600 font-medium mt-1">CGPA: 6.3</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;