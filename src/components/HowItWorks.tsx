import { useState } from 'react';
import { Smartphone, Download, BarChart3, Fingerprint, Brain, Rocket, ChevronRight, Check } from 'lucide-react';

interface HowItWorksProps {
  theme: 'light' | 'dark';
}

interface StepItem {
  number: string;
  title: string;
  shortDesc: string;
  detailDesc: string;
  icon: any;
  colorClass: string;
  signals: string[];
}

export default function HowItWorks({ theme }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: StepItem[] = [
    {
      number: '01',
      title: 'Customer Activity',
      shortDesc: 'Natural, ambient digital browsing',
      detailDesc: 'A customer lands on your shop, app, or canvas. They scroll, pause, hover, read specifications, cycle color palettes, compare device setups, copy item numbers, and open tabs.',
      icon: Smartphone,
      colorClass: 'text-pink-500 bg-pink-500/10 border-pink-500/20',
      signals: ['Scroll acceleration rate', 'Palette change speed', 'Support tab comparison']
    },
    {
      number: '02',
      title: 'Behavior Collection',
      shortDesc: 'First-party client telemetry (No cookies)',
      detailDesc: 'Our ultra-lightweight client-side SDK collects these micro-gestures securely under first-party limits, preserving complete privacy without slowing render speeds.',
      icon: Download,
      colorClass: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      signals: ['Dwell times (ms)', 'Copy/Paste event handlers', 'Form-field hesitation metrics']
    },
    {
      number: '03',
      title: 'Journey Analysis',
      shortDesc: 'Event alignment and context tracking',
      detailDesc: 'Raw mouse tracks and viewport behaviors are aligned in timelines, standardizing disparate events into a single cohesive chronological footprint.',
      icon: BarChart3,
      colorClass: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
      signals: ['Multi-tab session matching', 'Sequential page dwell matrices', 'Velocity decay curves']
    },
    {
      number: '04',
      title: 'Intent Detection',
      shortDesc: 'AI decodes dynamic purchase readiness',
      detailDesc: 'Our proprietary model calculates immediate intent indicators (e.g. Price Objecting, Compatibility Concerns, High Premium Explorer, Casual Window Shopping) from behavior curves.',
      icon: Fingerprint,
      colorClass: 'text-cyan-primary bg-cyan-primary/10 border-cyan-primary/20',
      signals: ['Intent Score (0-100)', 'Budget Tier classifications', 'Affinity vectors']
    },
    {
      number: '05',
      title: 'Customer Intelligence',
      shortDesc: 'Generates context briefs & barriers',
      detailDesc: 'The system diagnoses concrete purchase barriers (such as "Uncertain about size fit") versus preferences (such as "Prefer bold primary colors").',
      icon: Brain,
      colorClass: 'text-purple-primary bg-purple-primary/10 border-purple-primary/20',
      signals: ['Barrier severity maps', 'Dynamic profile tags', 'Affinity rankings']
    },
    {
      number: '06',
      title: 'Hyper-Personalized Actions',
      shortDesc: 'Launch tailored client overrides',
      detailDesc: 'Triggers context-aware layout modifications, localized support chats, light swatches, countdown bundles, or private VIP pricing in 12 milliseconds.',
      icon: Rocket,
      colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      signals: ['API Dispatch payload', 'Targeted modal overrides', 'Ad retargeting sync']
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-24 select-none relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-primary/5 blur-[150px] mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-cyan-400 bg-cyan-primary/10 mb-4 uppercase font-mono">
            Platform Workflow
          </div>
          <h2 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-[#0F172A]'
          }`}>
            How <span className="bg-gradient-to-r from-purple-primary via-fuchsia-500 to-cyan-primary bg-clip-text text-transparent">IntentLens</span> Decodes Browsing
          </h2>
          <p className={`font-sans text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B]'
          }`}>
            Our platform digests complex client-side interactions, transforms them through our intelligence stack, and triggers high-conversion action pipelines immediately.
          </p>
        </div>

        {/* Step List & Details layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left panel: Vertical 6 steps list */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              const isSelected = activeStep === idx;
              
              return (
                <div
                  key={step.title}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? theme === 'dark'
                        ? 'bg-slate-900 border-purple-500/30 shadow-md shadow-purple-500/5'
                        : 'bg-white border-purple-200 shadow-md shadow-purple-100'
                      : theme === 'dark'
                        ? 'border-slate-900 bg-slate-950/20 hover:bg-slate-900/40 hover:border-slate-800'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Number Indicator */}
                    <span className={`font-mono text-xs font-bold leading-none ${
                      isSelected ? 'text-cyan-primary' : 'text-slate-500'
                    }`}>
                      {step.number}
                    </span>

                    {/* Step Icon */}
                    <div className={`p-2 rounded-lg border transition-all ${step.colorClass} ${
                      isSelected ? 'scale-110 shadow-sm' : ''
                    }`}>
                      <IconComp className="w-4 h-4" />
                    </div>

                    {/* Step Title/Preview */}
                    <div className="text-left">
                      <div className={`font-display text-sm font-bold tracking-tight transition-colors ${
                        isSelected 
                          ? 'text-cyan-primary' 
                          : theme === 'dark' ? 'text-slate-200 group-hover:text-white' : 'text-[#1E293B] group-hover:text-[#0F172A]'
                      }`}>
                        {step.title}
                      </div>
                      <div className={`font-sans text-[11px] truncate max-w-[200px] md:max-w-xs ${
                        theme === 'dark' ? 'text-slate-500' : 'text-[#334155] font-medium'
                      }`}>
                        {step.shortDesc}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
                    isSelected ? 'translate-x-1 text-cyan-primary' : 'text-slate-600 opacity-0 group-hover:opacity-100'
                  }`} />
                </div>
              );
            })}
          </div>

          {/* Right panel: Active step graphic illustration */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className={`relative rounded-2xl border p-6 md:p-8 flex flex-col justify-between h-full min-h-[400px] transition-all duration-500 ${
              theme === 'dark'
                ? 'bg-slate-950/80 border-slate-900 shadow-xl'
                : 'bg-white border-slate-200 shadow-xl shadow-slate-100'
            }`}>
              
              {/* Card top border accent glow */}
              <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-cyan-primary to-transparent" />

              {/* Step info display */}
              <div className="space-y-6">
                
                <div className="flex items-center justify-between">
                  {/* Step Code */}
                  <span className="font-mono text-xs text-purple-400 font-bold tracking-wider">
                    MODULE // {steps[activeStep].number}
                  </span>
                  
                  {/* Active Step Progress Badge */}
                  <span className={`font-mono text-[9px] border px-2 py-0.5 rounded-full ${
                    theme === 'dark' 
                      ? 'text-slate-500 bg-slate-950/50 dark:bg-slate-900 border-slate-800' 
                      : 'text-slate-700 bg-slate-50 border-slate-200 font-bold'
                  }`}>
                    Active Module
                  </span>
                </div>

                <div className="space-y-2 text-left">
                  <h3 className={`font-display text-2xl font-black tracking-tight ${
                    theme === 'dark' ? 'text-white' : 'text-[#0F172A]'
                  }`}>
                    {steps[activeStep].title}
                  </h3>
                  <p className={`font-sans text-sm leading-relaxed ${
                    theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'
                  }`}>
                    {steps[activeStep].detailDesc}
                  </p>
                </div>

                {/* Simulated Decoded Signals Block */}
                <div className={`rounded-xl p-4 text-left border ${
                  theme === 'dark' ? 'bg-slate-900/50 border-slate-850' : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}>
                  <h4 className="font-mono text-xs font-bold text-cyan-primary mb-3 uppercase tracking-wider">
                    Decoded Signals &amp; Attributes
                  </h4>
                  <ul className="space-y-2">
                    {steps[activeStep].signals.map((sig, sIdx) => (
                      <li key={sig} className="flex items-center gap-2 font-mono text-xs text-slate-400">
                        <span className="flex-shrink-0 w-4 h-4 rounded-full bg-cyan-primary/10 text-cyan-primary flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span className={theme === 'dark' ? 'text-slate-300' : 'text-[#1E293B] font-semibold'}>{sig}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Interactive pipeline indicator */}
              <div className="mt-8 pt-4 border-t border-slate-500/10 flex items-center justify-between">
                <span className="font-mono text-[10px] text-slate-500">Pipeline Latency: <strong className="text-emerald-400 font-normal">12ms</strong></span>
                <span className="font-mono text-[10px] text-slate-500">Privacy Status: <strong className="text-emerald-400 font-normal">COPPA &amp; GDPR Compliant</strong></span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
