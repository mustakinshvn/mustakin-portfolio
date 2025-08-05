import React from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Leadership from './components/sections/Leadership';
import useActiveSection from './hooks/useActiveSection';


function App() {
  const sectionIds = ['hero', 'about', 'education', 'skills', 'projects', 'leadership'];
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="bg-gray-900">
     
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Leadership />
      </main>
      <Footer />
    </div>
  );
}

export default App;