import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800 font-sans selection:bg-blue-200">
      
        <Navbar />
        
        
        <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
          </Routes>
        </main>

        
        <Footer />
      </div>
    </>
  );
}

export default App;