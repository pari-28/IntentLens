import { useState } from 'react';
import { EyeOff, Eye, TrendingDown, TrendingUp, AlertCircle, CheckCircle, Smartphone, Mail, Sparkles, RefreshCw } from 'lucide-react';

interface ChallengeProps {
  theme: 'light' | 'dark';
}

export default function Challenge({ theme }: ChallengeProps) {
  const [interactiveStep, setInteractiveStep] = useState<'legacy' | 'intent'>('intent');

  return (
    <section id="challenge" className={`py-20 md:py-24 overflow-hidden border-t border-b select-none transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-950/40 border-slate-900' 
        : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-purple-400 bg-purple-500/10 mb-4 uppercase font-mono">
            The Hyper-Personalization Challenge
          </div>
          <h2 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-[#0F172A]'
          }`}>
            The Multi-Billion Dollar <span className="bg-gradient-to-r from-purple-primary to-fuchsia-500 bg-clip-text text-transparent">"Intent Gap"</span>
          </h2>
          <p className={`font-sans text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B]'
          }`}>
            Traditional analytics track <strong>clicks</strong> and <strong>pageviews</strong>, but they miss the customer&apos;s true psychological triggers. Standard marketing retargets blindly, causing customer fatigue and wasted spend.
          </p>
        </div>

        {/* Interactive Comparison Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Challenge Description / Selection Sidebar */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-6">
            <h3 className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${
              theme === 'dark' ? 'text-slate-100' : 'text-[#0F172A]'
            }`}>
              Compare the Two Eras
            </h3>
            <p className={`font-sans text-sm ${
              theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'
            }`}>
              Click below to toggle between standard legacy tracking systems and IntentLens intelligence. Witness how understanding micro-behavior changes the outcome.
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={() => setInteractiveStep('legacy')}
                className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  interactiveStep === 'legacy'
                    ? theme === 'dark'
                      ? 'border-red-500/40 bg-red-950/20 text-red-400 font-bold'
                      : 'border-red-300 bg-red-50 text-red-900 font-bold'
                    : theme === 'dark'
                      ? 'border-slate-900 bg-slate-950/20 text-slate-400 hover:bg-slate-900/45'
                      : 'border-slate-200 bg-white text-[#334155] hover:bg-slate-50 font-medium'
                }`}
              >
                <div className={`p-2 rounded-lg ${interactiveStep === 'legacy' ? 'bg-red-500/15' : 'bg-slate-500/10'}`}>
                  <EyeOff className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className={`text-sm font-extrabold ${
                    theme === 'dark'
                      ? (interactiveStep === 'legacy' ? 'text-white' : 'text-slate-450')
                      : (interactiveStep === 'legacy' ? 'text-red-950' : 'text-[#0F172A]')
                  }`}>1. Legacy Analytics</div>
                  <div className={`text-[11px] ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569] font-medium'}`}>Blind clickstream & reactive retargeting</div>
                </div>
              </button>

              <button
                onClick={() => setInteractiveStep('intent')}
                className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  interactiveStep === 'intent'
                    ? theme === 'dark'
                      ? 'border-cyan-primary/40 bg-cyan-primary/5 text-cyan-400 font-bold glow-cyan'
                      : 'border-cyan-300 bg-cyan-50/50 text-cyan-950 font-bold'
                    : theme === 'dark'
                      ? 'border-slate-900 bg-slate-950/20 text-slate-400 hover:bg-slate-900/45'
                      : 'border-slate-200 bg-white text-[#334155] hover:bg-slate-50 font-medium'
                }`}
              >
                <div className={`p-2 rounded-lg ${interactiveStep === 'intent' ? 'bg-cyan-primary/15' : 'bg-slate-500/10'}`}>
                  <Eye className="w-5 h-5 text-cyan-primary" />
                </div>
                <div>
                  <div className={`text-sm font-extrabold ${
                    theme === 'dark'
                      ? (interactiveStep === 'intent' ? 'text-white' : 'text-slate-450')
                      : (interactiveStep === 'intent' ? 'text-cyan-950' : 'text-[#0F172A]')
                  }`}>2. IntentLens Journey</div>
                  <div className={`text-[11px] ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569] font-medium'}`}>Actionable customer mindsets decoded</div>
                </div>
              </button>
            </div>
          </div>

          {/* Visual Display Screen */}
          <div className="lg:col-span-8 flex flex-col">
            
            <div className={`flex-grow rounded-2xl border p-6 flex flex-col justify-between transition-all duration-500 ${
              interactiveStep === 'legacy'
                ? theme === 'dark' ? 'border-red-500/20 bg-red-950/5' : 'border-red-300 bg-red-50/50'
                : theme === 'dark' ? 'border-cyan-primary/20 bg-slate-950/60' : 'border-cyan-200 bg-cyan-50/15'
            } ${theme === 'dark' ? 'shadow-inner' : 'shadow-md border-slate-250'}`}>
              
              {/* Top Banner Status */}
              <div className="flex items-center justify-between pb-4 border-b border-dashed border-slate-505/10 mb-4">
                <span className={`font-mono text-xs ${theme === 'dark' ? 'text-slate-555' : 'text-[#475569] font-bold'}`}>EXPERIENCE PREVIEW</span>
                <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                  interactiveStep === 'legacy' ? 'text-red-500 bg-red-500/10' : 'text-cyan-primary bg-cyan-primary/10'
                }`}>
                  {interactiveStep === 'legacy' ? <AlertCircle className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  {interactiveStep === 'legacy' ? 'LEGACY: BLIND CLICK STREAM' : 'INTENTLENS: DECODED RAW-INTENT'}
                </span>
              </div>

              {/* Central Comparison Illustration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                
                {/* Visual block 1: Behaviors */}
                <div className={`rounded-xl p-4 transition-colors ${
                  theme === 'dark' ? 'bg-slate-950 border border-slate-900' : 'bg-slate-50 border border-slate-200 shadow-sm'
                }`}>
                  <h4 className="font-display text-sm font-bold tracking-tight text-purple-600 dark:text-purple-400 mb-3 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    Customer Touchpoints
                  </h4>
                  
                  {interactiveStep === 'legacy' ? (
                    <div className="space-y-3 font-mono text-xs">
                      <div className={`p-2 rounded flex justify-between border ${theme === 'dark' ? 'bg-slate-900/60 text-slate-400 border-transparent' : 'bg-white text-slate-900 border-slate-200 shadow-sm'}`}>
                        <span>[Click] Product Details</span>
                        <span className="text-red-700 font-bold">1 Click</span>
                      </div>
                      <div className={`p-2 rounded flex justify-between border ${theme === 'dark' ? 'bg-slate-900/60 text-slate-400 border-transparent' : 'bg-white text-slate-900 border-slate-200 shadow-sm'}`}>
                        <span>[Click] Shipping Form</span>
                        <span className="text-red-700 font-bold">Incomplete</span>
                      </div>
                      <div className={`p-2 rounded flex justify-between border ${theme === 'dark' ? 'bg-slate-900/60 text-slate-400 border-transparent' : 'bg-white text-slate-900 border-slate-200 shadow-sm'}`}>
                        <span>[State] Exited Session</span>
                        <span className="text-red-700 font-bold">Abandoned</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 font-mono text-xs">
                      <div className={`p-2 rounded flex flex-col border ${theme === 'dark' ? 'bg-slate-900/60 text-slate-300 border-transparent' : 'bg-white text-slate-900 border-slate-200 shadow-sm'}`}>
                        <div className="flex justify-between">
                          <span className="font-bold text-cyan-600 dark:text-cyan-400">Micro-Movements</span>
                          <span className="text-cyan-600 dark:text-cyan-400 font-bold">8 Actions</span>
                        </div>
                        <span className={`text-[10px] mt-1 ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569] font-medium'}`}>Dwell 140s on size-chart; hover over return policy twice.</span>
                      </div>
                      <div className={`p-2 rounded flex flex-col border ${theme === 'dark' ? 'bg-slate-900/60 text-slate-300 border-transparent' : 'bg-white text-slate-900 border-slate-200 shadow-sm'}`}>
                        <div className="flex justify-between">
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">Copy Signal</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">Event</span>
                        </div>
                        <span className={`text-[10px] mt-1 ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569] font-medium'}`}>Copied product specs to compare mobile iOS sync values.</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Visual block 2: System Action */}
                <div className={`rounded-xl p-4 transition-colors ${
                  theme === 'dark' ? 'bg-slate-950 border border-slate-900' : 'bg-slate-50 border border-slate-200 shadow-sm'
                }`}>
                  <h4 className="font-display text-sm font-bold tracking-tight text-cyan-600 dark:text-cyan-400 mb-3 flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    Automated Actions
                  </h4>

                  {interactiveStep === 'legacy' ? (
                    <div className="space-y-3">
                      <div className={`p-2 rounded text-xs leading-relaxed border ${theme === 'dark' ? 'bg-red-950/10 border-red-500/20 text-red-300' : 'bg-white border-red-200 text-[#1E293B] font-bold'}`}>
                        <strong className={`${theme === 'dark' ? 'text-red-400' : 'text-red-800'}`}>Generic Email Blast:</strong>
                        <p className={`text-[11px] mt-1 ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569] font-medium'}`}>Sends immediate &quot;You Left Items in Cart! 10% OFF&quot; mass coupon next day. Customer ignores it.</p>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-red-700 font-bold">
                        <TrendingDown className="w-4 h-4 text-red-650" />
                        <span>Conversion Rate: 1.2%</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className={`p-2 rounded text-xs leading-relaxed border ${theme === 'dark' ? 'bg-cyan-950/10 border-cyan-primary/20 text-cyan-300' : 'bg-white border-cyan-200 text-[#1E293B] font-bold'}`}>
                        <strong className="text-cyan-650 dark:text-cyan-400 font-black">Hyper-Personalized Realtime Block:</strong>
                        <p className={`text-[11px] mt-1 ${theme === 'dark' ? 'text-slate-450' : 'text-[#475569] font-medium'}`}>Triggers custom AR light swatch &amp; overnight delivery guarantee in high dwell state. Solves specifications obstacle.</p>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                        <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 animate-bounce" />
                        <span>Conversion Rate: 6.8% (+4x gain)</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Bottom Quote / Verdict */}
              <div className={`p-4 rounded-xl mt-4 border ${
                interactiveStep === 'legacy'
                  ? theme === 'dark'
                    ? 'border-red-900/30 bg-red-950/20 text-red-300'
                    : 'border-red-200 bg-red-50/80 text-red-900'
                  : theme === 'dark'
                    ? 'border-emerald-900/30 bg-emerald-950/20 text-emerald-300'
                    : 'border-emerald-200 bg-emerald-50/80 text-emerald-900'
              }`}>
                <p className="text-xs font-sans italic text-center font-extrabold leading-normal">
                  {interactiveStep === 'legacy' 
                    ? '"Spamming discount codes devalues premium brands and completely ignores the customer\'s structural questions."'
                    : '"Addressing the customer\'s core compatibility, light, or texture obstacles saves the sale at full-price margins!"'
                  }
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
