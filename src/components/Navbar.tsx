import { useState } from 'react';
import { Sun, Moon, Menu, X, Eye, Sparkles } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navbar({ theme, toggleTheme, activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Interactive Dashboard', href: '#dashboard' },
    { name: 'Use Cases', href: '#use-cases' },
  ];

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-950/80 border-b border-slate-900 backdrop-blur-md'
        : 'bg-white/80 border-b border-slate-100 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative flex items-center gap-2 group">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-purple-primary to-cyan-primary p-[1.5px] shadow-sm">
                <div className="w-full h-full rounded-[7px] flex items-center justify-center bg-slate-950/90 text-white group-hover:bg-slate-950/20 transition-all duration-300">
                  <Eye className="w-4 h-4 text-cyan-primary animate-pulse" />
                </div>
                {/* Visual Glow */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-purple-primary to-cyan-primary opacity-0 group-hover:opacity-40 blur-sm transition-opacity duration-300" />
              </div>
              <span className="font-display text-lg tracking-tight font-black flex items-center">
                <span className={theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}>Intent</span>
                <span className="bg-gradient-to-r from-purple-primary to-cyan-primary bg-clip-text text-transparent">Lens</span>
                <span className="ml-1 text-[10px] font-mono font-medium px-1.5 py-0.2 rounded-full border border-purple-500/30 text-purple-400 bg-purple-500/10">v1.0</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className={`font-sans text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  activeSection === item.href 
                    ? theme === 'dark' ? 'text-cyan-400 font-bold' : 'text-cyan-600 font-black'
                    : theme === 'dark' 
                      ? 'text-slate-400 hover:text-white' 
                      : 'text-[#334155] hover:text-[#0F172A]'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Action Button & Theme Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all duration-300 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-yellow-400 hover:bg-slate-800 hover:text-yellow-300 hover:scale-105'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:scale-105'
              }`}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Premium CTA Button */}
            <button
              id="navbar-cta-btn"
              onClick={() => handleNavClick('#dashboard')}
              className="relative group overflow-hidden px-4 py-2 rounded-lg font-sans text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-primary to-cyan-primary transition-all duration-300 group-hover:scale-105" />
              <span className="relative text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live Demo
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            {/* Theme Toggle for Mobile */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-yellow-400 hover:bg-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none ${
                theme === 'dark' ? 'text-slate-400 hover:text-white bg-slate-900/50' : 'text-slate-600 hover:text-slate-950 bg-slate-100/50'
              }`}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-72 border-b' : 'max-h-0'
      } ${
        theme === 'dark' 
          ? 'bg-slate-950 border-slate-900' 
          : 'bg-white border-slate-200'
      }`}>
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item.href
                  ? theme === 'dark'
                    ? 'bg-gradient-to-r from-purple-primary/10 to-cyan-primary/10 text-cyan-400 border-l-4 border-cyan-400 font-extrabold'
                    : 'bg-indigo-50 text-indigo-900 border-l-4 border-indigo-600 font-extrabold'
                  : theme === 'dark'
                    ? 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                    : 'text-[#334155] hover:text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              {item.name}
            </button>
          ))}
          <div className="pt-2 px-3">
            <button
              onClick={() => handleNavClick('#dashboard')}
              className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-primary to-cyan-primary text-white text-sm font-semibold shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              Launch Live Demo
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
