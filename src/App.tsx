import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Challenge from './components/Challenge';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import UseCases from './components/UseCases';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // We prioritize keeping the gorgeous default dark mode for investors,
    // but support local storage persistence as standard high-fidelity practice.
    const saved = localStorage.getItem('intentlens-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return 'dark'; // Dark theme is default for futuristic AI aesthetic
  });

  const [activeSection, setActiveSection] = useState<string>('#hero');

  useEffect(() => {
    localStorage.setItem('intentlens-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigateTo = (selector: string) => {
    setActiveSection(selector);
    const element = document.querySelector(selector);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ease-in-out ${
      theme === 'dark' 
        ? 'dark bg-[#0B0F1A] text-white' 
        : 'light bg-slate-50 text-slate-900'
    }`}>
      
      {/* Visual Ambient Background glows on Dark Theme */}
      {theme === 'dark' && (
        <div className="absolute top-0 inset-x-0 h-[1000px] pointer-events-none overflow-hidden z-0">
          {/* Subtle horizontal gradient mesh */}
          <div className="absolute top-[-250px] left-1/4 w-[600px] h-[600px] rounded-full bg-purple-primary/10 blur-[150px] mix-blend-screen animate-pulse-glow" style={{ animationDuration: '6s' }} />
          <div className="absolute top-[-100px] right-1/4 w-[500px] h-[550px] rounded-full bg-cyan-primary/8 blur-[130px] mix-blend-screen animate-pulse-glow" style={{ animationDuration: '9s' }} />
        </div>
      )}

      {/* Main Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation bar */}
        <Navbar 
          theme={theme} 
          toggleTheme={toggleTheme} 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

        {/* Hero Section */}
        <Hero 
          theme={theme} 
          onNavigateToDashboard={() => handleNavigateTo('#dashboard')}
          onNavigateToFeatures={() => handleNavigateTo('#features')}
        />

        {/* Separator / Challenge Section */}
        <Challenge theme={theme} />

        {/* How It Works Section */}
        <HowItWorks theme={theme} />

        {/* Features Grid Segment */}
        <Features theme={theme} />

        {/* Fully Interactive Analytics Dashboard */}
        <Dashboard theme={theme} />

        {/* Detailed Use Cases Stories */}
        <UseCases theme={theme} />

        {/* Sleek Enterprise Footer */}
        <Footer theme={theme} />

      </div>

    </div>
  );
}
