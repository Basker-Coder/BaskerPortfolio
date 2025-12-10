import React, { useState } from 'react';
import { INITIAL_PROFILE } from './constants';
import { ProfileData } from './types';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { MagicEditor } from './components/MagicEditor';
import { Sparkles, Menu, X } from 'lucide-react';
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";





const App: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData>(INITIAL_PROFILE);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
  AOS.init({ duration: 1200 });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      }
    });
  });

  document.querySelectorAll(".progress-fill").forEach(el => observer.observe(el));
}, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="min-h-screen text-slate-200 selection:bg-primary/30 relative">
      
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-dark/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl text-primary tracking-tight">
            {profile.name.split(' ')[0]}<span className="text-white">.dev</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm hover:text-primary transition-colors font-medium">About</a>
            <a href="#experience" className="text-sm hover:text-primary transition-colors font-medium">Experience</a>
            <a href="#projects" className="text-sm hover:text-primary transition-colors font-medium">Projects</a>
            <button 
              onClick={() => setIsEditorOpen(true)}
              className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full hover:bg-primary hover:text-white transition-all text-sm font-medium shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            >
              <Sparkles size={14} />
              AI Edit
            </button>
          </div>

          {/* Mobile Nav Button */}
          <button className="md:hidden text-slate-300" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 p-6 flex flex-col gap-4 shadow-2xl">
            <a href="#about" onClick={toggleMobileMenu} className="text-lg font-medium text-slate-300">About</a>
            <a href="#experience" onClick={toggleMobileMenu} className="text-lg font-medium text-slate-300">Experience</a>
            <a href="#projects" onClick={toggleMobileMenu} className="text-lg font-medium text-slate-300">Projects</a>
            {/* <button 
              onClick={() => {
                setIsEditorOpen(true);
                toggleMobileMenu();
              }}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-lg mt-2"
            >
              <Sparkles size={18} />
              AI Magic Editor
            </button> */}
          </div>
        )}
      </nav>

      <main className="relative z-10">
        <Hero data={profile} />
        <About data={profile} />
        <section className="skills-section" id="skills" data-aos="fade-up">
  <h2 className="skills-title">Skills</h2>

  <p className="skills-description">
    Skilled Full-Stack Developer with strong expertise in both frontend and backend technologies.
    Experienced in building modern web applications, mobile apps, IoT systems, and scalable APIs.
    Passionate about clean UI/UX, optimized performance, and delivering end-to-end solutions.
  </p>

  <div className="skills-grid">

    {[
      { label: "HTML", percent: 100 },
      { label: "CSS", percent: 95 },
      { label: "JavaScript", percent: 90 },
      { label: "React.js", percent: 90 },
      { label: "Node.js / Express.js", percent: 85 },
      { label: "MongoDB / MySQL", percent: 90 },
     
      { label: "Python", percent: 75 },
      { label: "C / C++", percent: 80 },
      { label: "Git / GitHub / Postman", percent: 95 },
      
      { label: "React Native", percent: 85 },
      { label: "UI/UX (Figma / Canva)", percent: 95 },
    ].map((skill, idx) => (
      <div className="skill-item" key={idx}>
        <div className="skill-label">
          {skill.label} <span>{skill.percent}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ "--progress": `${skill.percent}%` } as React.CSSProperties}
          ></div>
        </div>
      </div>
    ))}

  </div>
</section>


        <Experience data={profile} />
        <Projects data={profile} />
        
        {/* Footer */}
        <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5 mt-20 backdrop-blur-sm">
          <p>Designed & Built by {profile.name} using React & Tailwind</p>
          <p className="mt-2 text-xs">Powered by Gemini 2.5 Flash</p>
        </footer>
      </main>

      <MagicEditor 
        isOpen={isEditorOpen} 
        onClose={() => setIsEditorOpen(false)} 
        onUpdate={setProfile}
      />
    </div>
  );
};

export default App;