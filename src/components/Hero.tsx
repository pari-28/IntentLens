import { Sparkles, Eye, ArrowRight, Play, Server, Database, BrainCircuit, Activity } from 'lucide-react';

interface HeroProps {
  theme: 'light' | 'dark';
  onNavigateToDashboard: () => void;
  onNavigateToFeatures: () => void;
}

export default function Hero({ theme, onNavigateToDashboard, onNavigateToFeatures }: HeroProps) {
  return (
    <section id="hero" className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden select-none">
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-purple-primary/15 blur-[120px] mix-blend-screen animate-float-slow pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-96 h-96 rounded-full bg-cyan-primary/15 blur-[120px] mix-blend-screen animate-float-medium pointer-events-none" />
      
      {/* Visual background lines (subtle grid) */}
      <div className={`absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(124,58,237,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,58,237,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none`} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            
            {/* Platform Tag */}
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all ${
              theme === 'dark'
                ? 'bg-purple-950/40 border-purple-800/40 text-purple-300'
                : 'bg-purple-50 border-purple-200 text-purple-700'
            }`}>
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-purple-400" />
              <span>CUSTOMER INTENT PLATFORM</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-primary animate-ping" />
            </div>

            {/* Title & Tagline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>
                See What Customers Want
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-primary via-fuchsia-500 to-cyan-primary bg-clip-text text-transparent animate-pulse-glow">
                Before They Say It
              </span>
            </h1>

            {/* Description */}
            <p className={`font-sans text-base sm:text-lg max-w-xl transition-colors ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Transforming raw customer behavior into real-time, actionable marketing intelligence.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <button
                onClick={onNavigateToDashboard}
                className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-sm tracking-wide text-white bg-gradient-to-r from-purple-primary to-cyan-primary hover:glow-cyan hover:scale-[1.02] shadow-lg transition-all cursor-pointer"
              >
                <span>View Live Dashboard</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              
              <button
                onClick={onNavigateToFeatures}
                className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-semibold text-sm tracking-wide border transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'border-slate-800 bg-slate-900/60 text-slate-200 hover:bg-slate-800/80 hover:text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Play className="w-4 h-4 text-purple-primary fill-purple-primary" />
                <span>Explore Features</span>
              </button>
            </div>

            {/* Trust Logos Banner (Enterprise references) */}
            <div className="pt-6 w-full">
              <p className={`text-xs font-mono tracking-wider font-semibold uppercase mb-3 ${
                theme === 'dark' ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Empowering modern marketing teams
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 items-center opacity-65 grayscale hover:grayscale-0 transition-all duration-300">
                <span className={`font-display font-extrabold text-sm tracking-tight ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>INDUSTRY-LEADING BRANDS</span>
                <span className={`font-display font-extrabold text-sm tracking-tight ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>TOP E-COMMERCE PLATFORMS</span>
                <span className={`font-display font-extrabold text-sm tracking-tight ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>GLOBAL RETAILERS</span>
              </div>
            </div>

          </div>

          {/* Hero Right Content (Futuristic AI visualization) */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            
            <div className={`relative w-full max-w-[420px] aspect-square rounded-3xl p-4 md:p-6 border transition-all duration-500 ${
              theme === 'dark'
                ? 'bg-slate-950/60 border-slate-900 shadow-xl glow-purple shadow-purple-950/10'
                : 'bg-white border-slate-100 shadow-xl hover:shadow-slate-200/50'
            }`}>
              
              {/* Spinning Ambient Circles */}
              <div className="absolute inset-0 rounded-3xl bg-radial from-transparent via-cyan-primary/5 to-transparent animate-pulse pointer-events-none" />
              
              {/* Corner tech accents */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-purple-primary" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyan-primary" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyan-primary" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-purple-primary" />

              {/* Central Visual Element */}
              <div className="relative w-full h-full flex flex-col justify-between">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-3 border-b border-purple-500/10">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-cyan-primary animate-pulse" />
                    <span className="font-mono text-xs text-purple-400 font-bold">INTENT_ENGINE_active</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    REALTIME STREAMS
                  </span>
                </div>

                {/* Animated Node Graph */}
                <div className="relative flex-grow flex items-center justify-center my-6">
                  
                  {/* Outer Concentric ring */}
                  <div className="absolute w-56 h-56 rounded-full border border-dashed border-purple-500/20 animate-[spin_40s_linear_infinite]" />
                  <div className="absolute w-44 h-44 rounded-full border border-cyan-primary/20 animate-[spin_25s_linear_infinite_reverse]" />
                  <div className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-purple-primary/10 to-cyan-primary/10 blur-md" />

                  {/* Nodes */}
                  {/* Central Node */}
                  <div className="absolute flex flex-col items-center justify-center z-10 w-20 h-20 rounded-full bg-slate-950 border border-cyan-primary shadow-glow-cyan text-center">
                    <BrainCircuit className="w-7 h-7 text-cyan-primary animate-pulse" />
                    <span className="font-sans text-[9px] font-bold text-white tracking-widest mt-1">INTENT</span>
                  </div>

                  {/* Satellite Node 1: Scroll Speed */}
                  <div className="absolute -top-4 -left-1 flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/90 border border-purple-500/30 text-white animate-[float-slow_6s_ease-in-out_infinite]">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    <span className="font-mono text-[9px]">dwell_rate: hi</span>
                  </div>

                  {/* Satellite Node 2: Copied Specifications */}
                  <div className="absolute top-1/3 -right-6 flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/90 border border-cyan-primary/30 text-white animate-[float-medium_5s_ease-in-out_infinite_1s]">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span className="font-mono text-[9px]">copy_event: specs</span>
                  </div>

                  {/* Satellite Node 3: Pricing Compare Tab */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/90 border border-purple-500/30 text-white animate-[float-slow_7s_ease-in-out_infinite_2s]">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    <span className="font-mono text-[9px]">tabs_cross: active</span>
                  </div>

                  {/* Satellite Node 4: Form-Factor Hover */}
                  <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/90 border border-cyan-primary/30 text-white animate-[float-medium_4s_ease-in-out_infinite_3s]">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span className="font-mono text-[9px]">img_cycle: full</span>
                  </div>

                  {/* Connecting SVG rays */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="50%" y1="12%" x2="50%" y2="50%" stroke="rgba(124,58,237,0.25)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="15%" y1="65%" x2="50%" y2="50%" stroke="rgba(6,182,212,0.25)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="88%" y1="36%" x2="50%" y2="50%" stroke="rgba(6,182,212,0.25)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="80%" y1="85%" x2="50%" y2="50%" stroke="rgba(124,58,237,0.25)" strokeWidth="1" />
                  </svg>

                </div>

                {/* Real-time Telemetry Stream */}
                <div className="bg-slate-950 rounded-xl p-3 border border-slate-900">
                  <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">Processing Stream ...</span>
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 space-y-0.5 truncate text-left">
                    <div className="text-cyan-400 truncate">&gt; user_82f1: hover &quot;shipping_faq&quot; (42s dwell)</div>
                    <div className="text-purple-400 truncate">&gt; user_82f1: intent_probability recalculated to 88%</div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
