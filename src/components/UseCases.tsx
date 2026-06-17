import { useState } from 'react';
import { 
  Sparkles, 
  ChevronRight, 
  Check, 
  Maximize2, 
  Heart, 
  Info, 
  Eye, 
  AlertCircle, 
  ShoppingCart, 
  Coins, 
  Activity, 
  Map, 
  Cpu, 
  Workflow, 
  ArrowRight,
  Database,
  Grid
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface UseCasesProps {
  theme: 'light' | 'dark';
}

export default function UseCases({ theme }: UseCasesProps) {
  const [activeCase, setActiveCase] = useState<number>(0);
  const [simulationStep, setSimulationStep] = useState<number>(0);

  // Unified Scenario Case Data matching the main types.ts configuration exactly!
  const cases = [
    {
      id: 'case-earbuds',
      title: 'Customer A: Earbud Shopper Scenario',
      subtitle: 'Premium Personal Audio — Decoded Custom Pink Focus',
      intro: 'A physical training running enthusiast is scanning a general audio catalog. Though they do not declare preferences, IntentLens decodes specific styling desires almost instantly.',
      metrics: [
        { label: 'Total Earbuds Inspected', val: '15 Models' },
        { label: 'Compared Competitors', val: '8 Core Contenders' },
        { label: 'Dwell Isolation', val: '145s Spot dwell' },
        { label: 'Wishlist Anchors', val: '1 Pink Earbud' },
        { label: 'Revisited Target', val: '5 distinct times' }
      ],
      steps: [
        { title: 'Wide Segment Search', text: 'Searches general sport earbuds, setting strict pricing parameters between ₹2000–₹3000. Ingests 15 total catalog views.' },
        { title: 'Aesthetic Spot Focus', text: 'Arrives on Blossom Pink variant. Micro-coordination vectors detect continuous deceleration and swatch hovers of 145 seconds.' },
        { title: 'Competitive Comparison', text: 'Launches side-by-side spec comparisons with 8 standard black alternative models, keeping active purchase suspended.' },
        { title: 'Wishlist Lock-In', text: 'Wishlists Blossom Pink variant and exits homepage. Returns 5 times over 24 hours to view stock and pricing updates on this single SKU.' }
      ],
      aiInsights: {
        colorPreference: { text: 'Subtle Pink color scheme matching sport style elements.', confidence: '98%' },
        budgetAffinity: { text: 'Strict mid-bracket range of ₹2000–₹3000.', confidence: '92%' },
        brandAffinity: { text: 'High alignment with popular value-performance labels (Noise, boAt).', confidence: '85%' },
        intentLevel: { text: 'High overall intent score compiled.', confidence: '92%' }
      },
      reasoningList: [
        'Dwell times on Blossom Pink model are 500% higher than average cohort baselines.',
        'Saves the single pink SKU to wishlist while rejecting comparable generic black models.',
        'Continuous cross-comparison across 8 competitor specification tables displays strict performance checks.',
        'Logged 5 separate mobile & desktop returning sessions to track availability of the specific pink casing.'
      ],
      outcome: 'AI recommendation dispatched: Notify customer when new pink earbuds under ₹3000 become available. Purchased immediately upon stock sync.'
    },
    {
      id: 'case-dresses',
      title: 'Customer B: Fashion Shopper Scenario',
      subtitle: 'Catalogue Apparel — Decoding Fit and Feature Barriers',
      intro: 'An apparel catalog seeker is broad-browsing lightweight wrap outfits, wishlisting various items but failing to finalize checkout due to specific style alignment friction.',
      metrics: [
        { label: 'Total Broad Views', val: '120 Outfits' },
        { label: 'Revisited Specific SKU', val: '7 Re-visits' },
        { label: 'Wishlisted Items count', val: '12 Floral Dresses' },
        { label: 'Cart Additions Count', val: '2 Items in Cart' },
        { label: 'Main Friction Area', val: 'Attribute gap exit' }
      ],
      steps: [
        { title: 'Explorative Catalog Sifting', text: 'Browses a massive volume of lightweight dresses (120 viewed styles) across multiple screens, searching for a combination of attributes.' },
        { title: 'Midi Affinity Return', text: 'Dwells intensely on one specific cotton dress 7 separate times, isolating product fabric weave metrics. Price range: ₹1500–₹2500.' },
        { title: 'Cart Commitment', text: 'Adds 2 alternate pink floral dresses to her active cart, initiating Checkout. However, neckline details and fitting specs are absent.' },
        { title: 'Deflation & Wishlist Hedge', text: 'Wishlists 12 total floral designs hoping for exact style matches. Exits cart checkout due to choice misalignment (missing Pink Floral V-Neck blend).' }
      ],
      aiInsights: {
        colorPreference: { text: 'Extensive search for Pink, Floral-designed coordinates.', confidence: '95%' },
        budgetAffinity: { text: 'Definitive budget threshold target between ₹1500–₹2500.', confidence: '89%' },
        brandAffinity: { text: 'Broad Multibrand boutique catalog exploration.', confidence: '72%' },
        intentLevel: { text: 'Evaluating brand alternatives with multiple active checkout blocks.', confidence: '88%' }
      },
      reasoningList: [
        'Massive catalog view rate (120 items) without purchase indicates active style search frustration.',
        'Returns to one exact pattern 7 times but refrains from buy, signaling missing attribute confirmation.',
        'Added 2 dresses to shopping cart while wishlisting 12 coordinate floral V-neck variants as hedges.',
        'Checkout drop maps directly to product pages lacking detailed chest stretch/sizing specifications.'
      ],
      outcome: 'AI recommendation dispatched: Show newly arrived floral V-neck dresses within budget. Layout re-rendered successfully.'
    }
  ];

  const handleCaseChange = (idx: number) => {
    setActiveCase(idx);
    setSimulationStep(0);
  };

  return (
    <section id="use-cases" className={`py-20 md:py-24 select-none relative overflow-hidden border-t transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-950/40 border-slate-900' 
        : 'bg-white border-slate-200'
    }`}>
      
      {/* Background illumination */}
      <div className="absolute top-1/4 right-5 w-80 h-80 rounded-full bg-cyan-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-5 w-80 h-80 rounded-full bg-purple-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-cyan-400 bg-cyan-primary/10 mb-4 uppercase font-mono">
            Interactive Playgrounds
          </div>
          <h2 id="interactive-playgrounds-hdr" className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-[#0F172A]'
          }`}>
            Interactive Use Case <span className="bg-gradient-to-r from-purple-primary via-fuchsia-500 to-cyan-primary bg-clip-text text-transparent font-black">Scenarios</span>
          </h2>
          <p className={`font-sans text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B]'
          }`}>
            Trace behavioral signals step-by-step and watch how the IntentLens cognitive mapping engine translates raw actions into deep purchase insights.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center border-b border-slate-500/10 mb-10 pb-1 max-w-lg mx-auto">
          {cases.map((cs, idx) => (
            <button
              id={`usecase-tab-btn-${idx}`}
              key={cs.id}
              onClick={() => handleCaseChange(idx)}
              className={`flex-1 py-3 text-center font-display text-xs font-black tracking-wider uppercase border-b-2 transition-all cursor-pointer outline-none ${
                activeCase === idx
                  ? 'border-cyan-primary text-cyan-primary font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              {idx === 0 ? 'Scenario 1: Pink Earbuds' : 'Scenario 2: Dress Attributes'}
            </button>
          ))}
        </div>

        {/* Content Shell Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT RAIL: Journey Simulator (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Simulation Controller Card */}
            <div className={`p-6 rounded-2xl border text-left relative flex flex-col justify-between ${
              theme === 'dark'
                ? 'bg-slate-950/70 border-slate-900 shadow-xl'
                : 'bg-white border-slate-200 shadow-md'
            }`}>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-500/10 mb-4">
                <span className={`font-mono text-[9px] px-2.5 py-0.5 rounded border font-bold uppercase select-none ${
                  theme === 'dark'
                    ? 'text-zinc-500 bg-slate-950 border-slate-900'
                    : 'text-slate-700 bg-slate-100 border-slate-200'
                }`}>
                  Behavior Trace Player
                </span>
                <span className="font-mono text-[9px] text-cyan-primary font-bold flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  LIVE CAPTURE
                </span>
              </div>

              <div className="space-y-4">
                <h4 className={`font-display text-sm font-black leading-tight ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>
                  Trace Player: {cases[activeCase].title}
                </h4>
                <p className={`font-sans text-xs leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'}`}>
                  {cases[activeCase].intro}
                </p>

                {/* Progress dot path */}
                <div className={`relative pl-6 space-y-5 border-l my-4 ${theme === 'dark' ? 'border-slate-850' : 'border-slate-200'}`}>
                  {cases[activeCase].steps.map((st, sidx) => {
                    const isPassed = simulationStep >= sidx;
                    const isCurrent = simulationStep === sidx;

                    return (
                      <div 
                        key={st.title} 
                        onClick={() => setSimulationStep(sidx)}
                        className={`relative cursor-pointer group transition-all duration-300 ${isCurrent ? 'scale-[1.01]' : 'opacity-65 hover:opacity-90'}`}
                      >
                        {/* Dot */}
                        <div className={`absolute -left-[30px] top-1 w-4 h-4 rounded-full border flex items-center justify-center font-mono text-[9px] font-black transition-all ${
                          isPassed
                            ? 'bg-cyan-primary border-cyan-400 text-slate-950 glow-cyan-sm'
                            : theme === 'dark'
                              ? 'bg-slate-950 border-slate-850 text-slate-500'
                              : 'bg-white border-slate-200 text-slate-400'
                        }`}>
                          {sidx + 1}
                        </div>

                        <h5 className={`font-display text-xs font-black transition-colors ${
                          isCurrent 
                            ? 'text-cyan-primary' 
                            : isPassed 
                              ? theme === 'dark' ? 'text-slate-250' : 'text-[#1E293B]' 
                              : 'text-[#475569]'
                        }`}>
                          {st.title}
                        </h5>
                        {isCurrent && (
                          <p className={`font-sans text-[11px] mt-1 leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-semibold'}`}>
                            {st.text}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Control Action segment */}
                <div className={`flex gap-2 justify-between items-center p-2 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-slate-950/40 border-slate-900'
                    : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}>
                  <button
                    disabled={simulationStep === 0}
                    onClick={() => setSimulationStep(simulationStep - 1)}
                    className={`px-3 py-1.5 rounded border text-xs font-bold font-mono disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
                    }`}
                  >
                    PREV
                  </button>
                  <span className="font-mono text-[10px] text-slate-500">
                    Step {simulationStep + 1} of 4
                  </span>
                  <button
                    disabled={simulationStep === 3}
                    onClick={() => setSimulationStep(simulationStep + 1)}
                    className="px-3 py-1.5 rounded bg-cyan-primary text-slate-950 font-black text-xs font-mono disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:opacity-90"
                  >
                    NEXT
                  </button>
                </div>

              </div>

            </div>

            {/* Quick Metrics Ticker */}
            <div className="grid grid-cols-2 gap-3">
              {cases[activeCase].metrics.slice(0, 4).map((mt) => (
                <div key={mt.label} className={`p-3 rounded-xl border text-left ${
                  theme === 'dark' ? 'bg-slate-950/50 border-slate-900' : 'bg-slate-50 border-slate-250'
                }`}>
                  <span className="font-mono text-[8px] text-slate-500 font-bold block uppercase">{mt.label}</span>
                  <strong className={`font-display text-xs font-black block mt-0.5 ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>
                    {mt.val}
                  </strong>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT RAIL: Deep AI Cognition Panel, Explanations & Reasoning (Col span 7) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* AI Insights Panel */}
            <div className={`p-6 rounded-2xl border relative flex flex-col justify-between transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-slate-950/70 border-slate-900 shadow-xl'
                : 'bg-white border-slate-200 shadow-lg'
            }`}>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-500/10 mb-4 bg-gradient-to-r from-purple-primary/10 to-transparent p-3 -mx-6 -mt-6 rounded-t-2xl">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-primary animate-pulse" />
                  <span className={`font-mono text-[10px] font-extrabold uppercase tracking-wide ${theme === 'dark' ? 'text-purple-400' : 'text-purple-800'}`}>
                    COGNITIVE AI ANALYSIS INSIGHTS
                  </span>
                </div>
                <span className="font-mono text-[8.5px] border border-cyan-500/20 text-cyan-primary bg-cyan-primary/5 px-2 py-0.5 rounded-full font-bold">
                  ACTIVE ANALYSIS
                </span>
              </div>

              {activeCase === 0 ? (
                <div className="space-y-4">
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-800'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        Hidden Color Preference Detected
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">98% CONF</span>
                    </div>
                    <p className={`font-sans text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'}`}>
                      {cases[0].aiInsights.colorPreference.text}
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-800'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        Budget Affinity Identified
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">92% CONF</span>
                    </div>
                    <p className={`font-sans text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'}`}>
                      {cases[0].aiInsights.budgetAffinity.text}
                    </p>
                  </div>

                  {/* Item 3 */}
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-800'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        Brand Affinity Identified
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">85% CONF</span>
                    </div>
                    <p className={`font-sans text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'}`}>
                      {cases[0].aiInsights.brandAffinity.text}
                    </p>
                  </div>

                  {/* Item 4 */}
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-850 text-purple-750'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        AI Baseline Ingestion Summary
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">94% CONF</span>
                    </div>
                    <p className={`font-sans text-xs font-semibold ${theme === 'dark' ? 'text-slate-350' : 'text-[#1E293B]'}`}>
                      {cases[0].aiInsights.intentLevel.text}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-800'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        Preferred Visual Pattern (Color & Style)
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">95% CONF</span>
                    </div>
                    <p className={`font-sans text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'}`}>
                      {cases[1].aiInsights.colorPreference.text}
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-800'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        Budget Range Identified
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">89% CONF</span>
                    </div>
                    <p className={`font-sans text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'}`}>
                      {cases[1].aiInsights.budgetAffinity.text}
                    </p>
                  </div>

                  {/* Item 3 */}
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-800'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        Brand & Exploration Focus
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">80% CONF</span>
                    </div>
                    <p className={`font-sans text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B] font-medium'}`}>
                      {cases[1].aiInsights.brandAffinity.text}
                    </p>
                  </div>

                  {/* Item 4 */}
                  <div className={`p-3 border rounded-xl space-y-1 ${theme === 'dark' ? 'bg-purple-500/5 border-purple-500/10' : 'bg-purple-5/50 border-purple-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold font-display text-[11px] uppercase tracking-wide flex items-center gap-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-800'}`}>
                        <Check className="w-3.5 h-3.5 text-cyan-primary" />
                        Aesthetic Motifs Matching Score
                      </span>
                      <span className="font-mono text-[9px] text-cyan-primary bg-cyan-primary/10 px-1.5 py-0.2 rounded font-extrabold">88% CONF</span>
                    </div>
                    <p className={`font-sans text-xs font-semibold ${theme === 'dark' ? 'text-slate-200' : 'text-[#1E293B]'}`}>
                      {cases[1].aiInsights.intentLevel.text}
                    </p>
                  </div>
                </div>
              )}

              {/* Underlying Reasoning explanation */}
              <div className="mt-5 space-y-2">
                <span className="font-mono text-[9px] text-slate-500 block uppercase font-bold tracking-wider">// AI ENGINE REASONING PATHS</span>
                <ul className="space-y-1.5">
                  {cases[activeCase].reasoningList.map((rs, rIdx) => (
                    <li key={rIdx} className={`text-xs font-sans flex items-start gap-1.5 ${theme === 'dark' ? 'text-slate-400' : 'text-[#334155] font-semibold'}`}>
                      <span className="text-cyan-primary font-bold mt-0.5">•</span>
                      <span>{rs}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Visual Node Flowchart */}
            <div className={`p-5 rounded-2xl border relative text-left ${
              theme === 'dark'
                ? 'bg-slate-950/70 border-slate-900'
                : 'bg-slate-50 border-slate-200'
            }`}>
              
              <div className="flex items-center gap-2 pb-3 border-b border-slate-500/10 mb-4 select-none">
                <Workflow className="w-4 h-4 text-cyan-primary" />
                <span className="font-mono text-[9px] text-slate-400 font-black uppercase tracking-wider">
                  VISUAL COGNITIVE PATHWAY MAP
                </span>
              </div>

              {/* Node diagram */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center text-center relative select-none">
                
                {/* Node 1 */}
                <div className={`p-2.5 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-slate-950 border-slate-900' 
                    : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <span className={`font-mono text-[7.5px] font-bold block uppercase tracking-wide ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>STAGE 1</span>
                  <strong className={`font-display text-[10.5px] font-bold block leading-none mt-1 ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>Raw Micro Signals</strong>
                  <span className={`font-mono text-[7px] block mt-0.5 leading-tight ${theme === 'dark' ? 'text-zinc-550' : 'text-[#475569] font-medium'}`}>Cursor coordinates, scroll speed</span>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center text-slate-700 py-1 md:py-0">
                  <ArrowRight className="w-4 h-4 rotate-90 md:rotate-0 text-cyan-primary animate-pulse" />
                </div>

                {/* Node 2 */}
                <div className={`p-2.5 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-slate-950 border-slate-900' 
                    : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <span className={`font-mono text-[7.5px] font-bold block uppercase tracking-wide ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>STAGE 2</span>
                  <strong className={`font-display text-[10.5px] font-bold block leading-none mt-1 ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>Vector Embeddings</strong>
                  <span className={`font-mono text-[7px] block mt-0.5 leading-tight ${theme === 'dark' ? 'text-zinc-550' : 'text-[#475569] font-medium'}`}>Dwell isolation index, zoom spikes</span>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center text-slate-700 py-1 md:py-0">
                  <ArrowRight className="w-4 h-4 rotate-90 md:rotate-0 text-cyan-primary animate-pulse" />
                </div>

                {/* Node 3 */}
                <div className={`p-2.5 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-slate-950 border-slate-900' 
                    : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <span className={`font-mono text-[7.5px] font-bold block uppercase tracking-wide ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>STAGE 3</span>
                  <strong className={`font-display text-[10.5px] font-bold block leading-none mt-1 ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>Cognitive Inference</strong>
                  <span className={`font-mono text-[7px] block mt-0.5 leading-tight ${theme === 'dark' ? 'text-zinc-550' : 'text-[#475569] font-medium'}`}>Friction matching, color affinity</span>
                </div>

              </div>

              {/* Output Verdict Seg */}
              <div className="mt-4 p-3 bg-cyan-primary/5 rounded-xl border border-cyan-primary/20 flex justify-between items-center select-none">
                <span className="font-mono text-[9px] text-cyan-primary leading-tight font-bold uppercase tracking-wider">
                  Verified Engine Logic Complete
                </span>
                <span className="font-mono text-[9px] text-slate-500">
                  Response latency: <strong className="text-cyan-primary font-bold">12ms</strong>
                </span>
              </div>

            </div>

            {/* Outcomes Block */}
            <div className={`p-5 rounded-xl border ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-purple-primary/10 via-cyan-primary/10 to-transparent border-purple-500/20'
                : 'bg-purple-50 border-purple-200 shadow-inner'
            }`}>
              <div className="flex items-center justify-between mb-1">
                <span className={`font-mono text-[9px] font-extrabold uppercase tracking-widest ${theme === 'dark' ? 'text-purple-400' : 'text-purple-800'}`}>REAL-TIME OVERRIDE VALUE</span>
                <span className="font-mono text-[9px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.2 rounded-full font-bold uppercase w-max">
                  Target Outcome
                </span>
              </div>
              <p className={`font-mono text-xs font-black leading-relaxed ${theme === 'dark' ? 'text-white' : 'text-purple-950'}`}>
                &gt;&gt; {cases[activeCase].outcome}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
