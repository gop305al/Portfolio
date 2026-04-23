import React from 'react';
import { Code, Database, Layout, User } from 'lucide-react';

const Skills = () => {
  return (
    <section className="animate-fade-in-up">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-blue-100 rounded-xl">
          <Code className="text-blue-600" size={24} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Technical Skills</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Core", icon: <Database size={20} className="text-purple-500"/>, items: ["Python", "MySQL", "Data Structures & Algorithms", "OOP Concepts"] },
          { title: "Web Tech", icon: <Layout size={20} className="text-blue-500"/>, items: ["HTML5 & CSS3", "JavaScript", "RESTful APIs", "CRUD Operations"] },
          { title: "Frameworks", icon: <Code size={20} className="text-indigo-500"/>, items: ["Django", "React.js", "Bootstrap", "Tailwind CSS"] },
          { title: "Tools & Strengths", icon: <User size={20} className="text-teal-500"/>, items: ["Git, GitHub, VS Code", "Quick learner", "Strong problem-solving", "Team communication"] }
        ].map((skill, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2 border-b border-gray-50 pb-3">
              {skill.icon} {skill.title}
            </h3>
            <ul className="space-y-3 text-gray-600 font-medium">
              {skill.items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;