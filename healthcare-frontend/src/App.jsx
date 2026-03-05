import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Cardiology from './components/Cardiology';
import Neurology from './components/Neurology';
import Orthopedic from './components/Orthopedic';
import Dental from './components/Dental';
import Emergency from './components/Emergency';
import Doctors from './components/Doctors';
import Stories from './components/Stories';
import Contact from './components/Contact';
import Register from './components/Register';
import Footer from './components/Footer';

// --- Main App Component ---

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [language, setLanguage] = useState('EN');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-x-hidden">
        <Navbar
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          language={language}
          setLanguage={setLanguage}
        />

        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/about" element={<About language={language} />} />
          <Route path="/services" element={<Services language={language} />} />
          <Route path="/services/cardiology" element={<Cardiology language={language} />} />
          <Route path="/services/neurology" element={<Neurology language={language} />} />
          <Route path="/services/orthopedic" element={<Orthopedic language={language} />} />
          <Route path="/services/dental" element={<Dental language={language} />} />
          <Route path="/emergency" element={<Emergency language={language} />} />
          <Route path="/doctors" element={<Doctors language={language} />} />
          <Route path="/stories" element={<Stories language={language} />} />
          <Route path="/contact" element={<Contact language={language} />} />
          <Route path="/register" element={<Register language={language} />} />
          <Route path="/login" element={<Register language={language} />} />
        </Routes>

        {/* Global Footer */}
        <Footer language={language} />
      </div>
    </Router>
  );
}

export default App;
