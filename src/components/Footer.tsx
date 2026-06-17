import { Eye } from 'lucide-react';

interface FooterProps {
  theme: 'light' | 'dark';
}

export default function Footer({ theme }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className={`py-12 border-t select-none transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-950 border-slate-900 text-slate-400' 
        : 'bg-white border-slate-200 text-[#1E293B]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8 text-left">
          
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleScrollToTop}>
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-primary to-cyan-primary p-[1.5px] shadow-sm">
                <div className="w-full h-full rounded-[7px] flex items-center justify-center bg-slate-950 text-white">
                  <Eye className="w-4 h-4 text-cyan-primary" />
                </div>
              </div>
              <span className="font-display text-base tracking-tight font-black">
                <span className={theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}>Intent</span>
                <span className="bg-gradient-to-r from-purple-primary to-cyan-primary bg-clip-text text-transparent">Lens</span>
              </span>
            </div>
            
            <p className={`font-sans text-xs leading-relaxed max-w-sm ${
              theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'
            }`}>
              IntentLens is an AI-powered customer journey intelligence platform built for elite e-commerce and retail environments who believe understanding micro-behaviors solves the sales funnel.
            </p>
          </div>

          {/* Links Col 1: Product */}
          <div className="md:col-span-4 md:col-start-9 space-y-3 md:justify-self-end">
            <h4 className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
              theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'
            }`}>
              Navigation
            </h4>
            <ul className="space-y-2 text-xs md:text-right">
              <li><a href="#features" className={`transition-colors ${theme === 'dark' ? 'text-slate-400 hover:text-cyan-primary' : 'text-[#334155] hover:text-[#0F172A]'}`}>Features</a></li>
              <li><a href="#dashboard" className={`transition-colors ${theme === 'dark' ? 'text-slate-400 hover:text-cyan-primary' : 'text-[#334155] hover:text-[#0F172A]'}`}>Dashboard</a></li>
              <li><a href="#use-cases" className={`transition-colors ${theme === 'dark' ? 'text-slate-400 hover:text-cyan-primary' : 'text-[#334155] hover:text-[#0F172A]'}`}>Use Cases</a></li>
              <li><a href="#features" className={`transition-colors ${theme === 'dark' ? 'text-slate-400 hover:text-cyan-primary' : 'text-[#334155] hover:text-[#0F172A]'}`}>About</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-center sm:text-left ${
          theme === 'dark' ? 'border-slate-500/10 text-slate-500' : 'border-slate-200 text-[#475569]'
        }`}>
          <div>
            <span>&copy; IntentLens. Empowering modern marketing teams.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
