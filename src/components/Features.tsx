import { useState } from 'react';
import { 
  Fingerprint, 
  Compass, 
  Users, 
  Gauge, 
  Zap, 
  Share2, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Activity, 
  Coins, 
  CheckCircle, 
  MousePointer, 
  FileText,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeaturesProps {
  theme: 'light' | 'dark';
}

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: any;
  colorClass: string;
  glowClass: string;
  badge: string;
  highlightSignal: string;
  
  // Interactive Expansion parameters
  expandedDetailsTitle: string;
  expandedDetailsSubtitle: string;
}

export default function Features({ theme }: FeaturesProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>('intent-det');

  // Slide value for Purchase Readiness calculator
  const [simDwell, setSimDwell] = useState<number>(120);
  const [simScroll, setSimScroll] = useState<number>(30);
  const [simSKUClip, setSimSKUClip] = useState<boolean>(true);

  // Selector for Blockers in NBA simulator
  const [simNBAObstacle, setSimNBAObstacle] = useState<'Size' | 'Warranty' | 'Price'>('Size');

  const features: FeatureItem[] = [
    {
      id: 'intent-det',
      title: 'Intent Detection',
      description: 'Decode whether a user is a high-value researcher, a casual visual browser, or a highly motivated coupon seeker.',
      icon: Fingerprint,
      colorClass: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
      glowClass: 'rgba(124, 58, 237, 0.15)',
      badge: 'PROPRIETARY ENGINE',
      highlightSignal: 'Mathematical micro-coordinate modeler',
      expandedDetailsTitle: 'Raw Ingestion Decoded Parameters Matrix',
      expandedDetailsSubtitle: 'How IntentLens analyzes raw clickstream logs into semantic score metrics in under 12ms.'
    },
    {
      id: 'journey-int',
      title: 'Customer Journey Intelligence',
      description: 'Map complete client layouts in real-time. Discover where customers linger on size-charts, product codes, or warranties.',
      icon: Compass,
      colorClass: 'text-cyan-primary border-cyan-primary/20 bg-cyan-primary/5',
      glowClass: 'rgba(6, 182, 212, 0.15)',
      badge: 'VISUAL TRACKERS',
      highlightSignal: 'Dynamic page coordinates tracer',
      expandedDetailsTitle: 'Active Capture Stream Log Matrix',
      expandedDetailsSubtitle: 'Live micro-signals mapped dynamically to determine cognitive attention vectors.'
    },
    {
      id: 'dynamic-personas',
      title: 'Dynamic Persona Generation',
      description: 'Abandon static demographic lists. Group active traffic on immediate, real-time behavioral vectors (e.g., Sizing-hesitator).',
      icon: Users,
      colorClass: 'text-pink-400 border-pink-500/20 bg-pink-500/5',
      glowClass: 'rgba(236, 72, 153, 0.15)',
      badge: 'NO-CODE CLUSTERS',
      highlightSignal: 'Self-adjusting customer segments',
      expandedDetailsTitle: 'Real-Time Persona Classifier Engine',
      expandedDetailsSubtitle: 'Classifies anonymous browsers into high-value personas based on current session movements.'
    },
    {
      id: 'purchase-scoring',
      title: 'Purchase Readiness Analysis',
      description: 'Generate instant purchase intent probability scales based on reading speed, cursor deceleration, copy gestures, and tab focus rates.',
      icon: Gauge,
      colorClass: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
      glowClass: 'rgba(52, 211, 153, 0.15)',
      badge: 'PREDICTIVE STATS',
      highlightSignal: '0-100 real-time readiness tier',
      expandedDetailsTitle: 'Readiness Scoring Sandbox Simulator',
      expandedDetailsSubtitle: 'Experiment with raw session coordinates to see how the mathematical readiness index calculates.'
    },
    {
      id: 'next-action',
      title: 'Next Best Action Recommendations',
      description: 'AI suggests the best overrides to close the sale immediately, such as AR swatches or sizing overlays.',
      icon: Zap,
      colorClass: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5',
      glowClass: 'rgba(99, 102, 241, 0.15)',
      badge: 'DECISIONING ENGINE',
      highlightSignal: 'Recommends matching high-retention coupons',
      expandedDetailsTitle: 'Targeted Offer Decision Router Block',
      expandedDetailsSubtitle: 'Simulate specific customer frustrations inside the router to see the targeted conversion override.'
    }
  ];

  const toggleExpand = (id: string) => {
    if (expandedCardId === id) {
      setExpandedCardId(null);
    } else {
      setExpandedCardId(id);
    }
  };

  // Calculations for static Readiness Score simulator
  const calculatedReadinessScore = Math.min(100, Math.max(10, 
    Math.round((simDwell / 3) + (simScroll * 1.2) + (simSKUClip ? 25 : 0))
  ));

  let simReadinessTier = 'COLD';
  let simReadinessColor = 'text-slate-400';
  if (calculatedReadinessScore >= 85) {
    simReadinessTier = 'HOT (Immediate Checkout Opportunity)';
    simReadinessColor = 'text-rose-400';
  } else if (calculatedReadinessScore >= 60) {
    simReadinessTier = 'WARM (Active Evaluation Basket)';
    simReadinessColor = 'text-amber-400';
  } else {
    simReadinessTier = 'COLD INTERACT (Browsing/Unsure)';
    simReadinessColor = 'text-cyan-primary';
  }

  return (
    <section id="features" className={`py-20 md:py-24 select-none relative overflow-hidden transition-colors duration-300 border-t ${
      theme === 'dark' 
        ? 'bg-slate-950/20 border-slate-900' 
        : 'bg-slate-50/40 border-slate-200'
    }`}>
      
      {/* Background ambient highlights */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-purple-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-cyan-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-purple-400 bg-purple-500/10 mb-4 uppercase font-mono">
            Platform Capabilities
          </div>
          <h2 id="features-section-hdr" className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-[#0F172A]'
          }`}>
            Engineered For <span className="bg-gradient-to-r from-purple-primary via-fuchsia-500 to-cyan-primary bg-clip-text text-transparent font-black">Conversion Impact</span>
          </h2>
          <p className={`font-sans text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B]'
          }`}>
            Explore our five core customer journey intelligence tools. Click on any card below to open its live interactive showcase.
          </p>
        </div>

        {/* 5-Item Beautiful Expandable Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-8">
          {features.map((feat) => {
            const IconComp = feat.icon;
            const isHovered = hoveredCard === feat.id;
            const isExpanded = expandedCardId === feat.id;

            return (
              <button
                id={`feature-card-btn-${feat.id}`}
                key={feat.id}
                onMouseEnter={() => setHoveredCard(feat.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => toggleExpand(feat.id)}
                className={`group relative rounded-2xl p-5 border text-left transition-all duration-300 flex flex-col justify-between cursor-pointer outline-none ${
                  isExpanded
                    ? theme === 'dark'
                      ? 'border-cyan-primary/50 bg-cyan-primary/5 glow-cyan-sm scale-[1.01]'
                      : 'border-cyan-400 bg-cyan-primary/[3%] scale-[1.01] shadow-md'
                    : theme === 'dark'
                      ? 'bg-slate-950/60 border-slate-900 hover:border-slate-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-350 shadow-sm'
                }`}
              >
                {/* Visual Top Highlight Line */}
                <div className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-cyan-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-3.5 w-full">
                  {/* Icon & Badge Row */}
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-lg border transition-all duration-300 ${feat.colorClass} ${
                      isHovered ? 'scale-110' : ''
                    }`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className={`font-mono text-[8.5px] font-bold px-2 py-0.5 rounded-full select-none border ${
                      theme === 'dark' 
                        ? 'text-slate-450 border-slate-800 bg-slate-950/50' 
                        : 'text-slate-700 border-slate-200 bg-slate-50'
                    }`}>
                      {feat.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className={`font-display text-sm font-extrabold tracking-tight transition-colors ${
                      theme === 'dark' 
                        ? 'text-slate-100 group-hover:text-white' 
                        : 'text-[#0F172A] group-hover:text-slate-950 font-black'
                    }`}>
                      {feat.title}
                    </h3>
                    <p className={`font-sans text-[11px] leading-relaxed transition-colors ${
                      theme === 'dark' ? 'text-slate-400 group-hover:text-slate-350' : 'text-[#1E293B] font-medium'
                    }`}>
                      {feat.description}
                    </p>
                  </div>
                </div>

                {/* Simulated Signal Badge at Bottom */}
                <div className="mt-4 pt-3 border-t border-slate-500/10 flex items-center justify-between w-full font-mono text-[8px] text-slate-500">
                  <span className="truncate max-w-[85%]">
                    Telemetry: <strong className={`font-bold ${theme === 'dark' ? 'text-purple-400' : 'text-purple-850 text-purple-700'}`}>{feat.highlightSignal}</strong>
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-3 h-3 text-cyan-primary" />
                  ) : (
                    <ChevronDown className={`w-3 h-3 ${theme === 'dark' ? 'text-slate-500 group-hover:text-cyan-primary' : 'text-slate-600 group-hover:text-cyan-primary'}`} />
                  )}
                </div>

              </button>
            );
          })}
        </div>

        {/* Outer Expandable Showcases */}
        <div className="h-auto">
          <AnimatePresence mode="wait">
            {expandedCardId && (
              <motion.div
                key={expandedCardId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className={`p-6 rounded-2xl border text-left ${
                  theme === 'dark'
                    ? 'bg-slate-950/70 border-slate-900 shadow-2xl'
                    : 'bg-white border-slate-200 shadow-xl'
                }`}
              >
                {/* Panel Header */}
                <div className="flex items-center gap-2 pb-3.5 border-b border-slate-500/10 mb-5">
                  <div className="p-1 rounded bg-cyan-primary/10 text-cyan-primary">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className={`font-display font-black text-sm uppercase tracking-wider leading-none ${
                      theme === 'dark' ? 'text-white' : 'text-[#0F172A]'
                    }`}>
                      {features.find(f => f.id === expandedCardId)?.expandedDetailsTitle}
                    </h4>
                    <span className={`font-sans text-xs mt-1 block ${
                      theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'
                    }`}>
                      {features.find(f => f.id === expandedCardId)?.expandedDetailsSubtitle}
                    </span>
                  </div>
                </div>

                {/* SHOWCASE DEFINITIONS */}

                {/* 1. INTENT DETECTION INTERACTIVE DETAILS */}
                {expandedCardId === 'intent-det' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-8 space-y-4">
                      <p className={`font-sans text-xs leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B]'}`}>
                        IntentLens bypasses core session cookies by mapping raw cursor vectors and scrolls directly. When a browser initiates catalog exploration, physical gestures catalog their active profile classes live.
                      </p>
                      
                      <div className="grid grid-cols-3 gap-3">
                        <div className={`p-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-200'}`}>
                          <span className={`font-mono text-[8px] font-bold block ${theme === 'dark' ? 'text-purple-400' : 'text-purple-700'}`}>// HEURESIS VECTOR 1</span>
                          <strong className={`font-display font-bold text-xs block mt-1 ${theme === 'dark' ? 'text-slate-100' : 'text-[#0F172A]'}`}>Dwell Velocity Curve</strong>
                          <span className={`font-mono text-[7px] block mt-0.5 leading-snug ${theme === 'dark' ? 'text-zinc-550' : 'text-[#475569]'}`}>Scroll rates matching high dwell is positive motivation.</span>
                        </div>
                        <div className={`p-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-200'}`}>
                          <span className={`font-mono text-[8px] font-bold block ${theme === 'dark' ? 'text-cyan-primary' : 'text-cyan-705'}`}>// HEURESIS VECTOR 2</span>
                          <strong className={`font-display font-bold text-xs block mt-1 ${theme === 'dark' ? 'text-slate-100' : 'text-[#0F172A]'}`}>Focus Coordinate Area</strong>
                          <span className={`font-mono text-[7px] block mt-0.5 leading-snug ${theme === 'dark' ? 'text-zinc-550' : 'text-[#475569]'}`}>Measuring specific pixels zoom rates against specifications tab.</span>
                        </div>
                        <div className={`p-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-200'}`}>
                          <span className={`font-mono text-[8px] font-bold block ${theme === 'dark' ? 'text-pink-400' : 'text-pink-700'}`}>// HEURESIS VECTOR 3</span>
                          <strong className={`font-display font-bold text-xs block mt-1 ${theme === 'dark' ? 'text-slate-100' : 'text-[#0F172A]'}`}>Comparative Clipboard</strong>
                          <span className={`font-mono text-[7px] block mt-0.5 leading-snug ${theme === 'dark' ? 'text-zinc-550' : 'text-[#475569]'}`}>Capturing text selectors copying SKU codes directly inside drawers.</span>
                        </div>
                      </div>
                    </div>

                    <div className={`md:col-span-4 rounded-xl p-4 border flex flex-col justify-between ${theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-200 shadow-sm'}`}>
                      <div>
                        <span className={`font-mono text-[8px] font-bold tracking-widest block uppercase ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>// LIVE DECODER ALGORITHM MATRIX</span>
                        <div className="font-mono text-[10px] text-emerald-400 space-y-1.5 mt-3 leading-normal">
                          <div className={`flex justify-between border-b pb-1 ${theme === 'dark' ? 'border-slate-900' : 'border-slate-200 text-emerald-700'}`}>
                            <span>Coordinate precision:</span>
                            <strong>±2px grid</strong>
                          </div>
                          <div className={`flex justify-between border-b pb-1 ${theme === 'dark' ? 'border-slate-900' : 'border-slate-200 text-emerald-700'}`}>
                            <span>Processing latency:</span>
                            <strong>8.4 milliseconds</strong>
                          </div>
                          <div className={`flex justify-between border-b pb-1 ${theme === 'dark' ? 'border-slate-900' : 'border-slate-200 text-emerald-700'}`}>
                            <span>Confidence margin:</span>
                            <strong>99.1% calibration</strong>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 p-2 bg-emerald-500/10 border border-emerald-500/20 rounded font-mono text-[10px] text-emerald-400 font-bold text-center select-none uppercase">
                        ✓ Ingestion pipeline active
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. CUSTOMER JOURNEY INTELLIGENCE DETAILS */}
                {expandedCardId === 'journey-int' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <p className="font-sans text-xs text-slate-400 leading-relaxed">
                        Conventional trace maps record entry and exits while ignoring how consumers read. IntentLens maps cursor decelerations and sizing guidelines expands, building an absolute coordinate pathway graph.
                      </p>

                      <div className="p-3.5 bg-slate-950 border border-slate-900 rounded-xl">
                        <span className="font-mono text-[8.5px] text-slate-500 font-bold uppercase tracking-wide">Captured Multi-tab coordination</span>
                        <p className="font-mono text-xs text-indigo-300 mt-1.5">
                          &gt; Interactivity mapped: 15 hovers, 4 zoom elements, sizing metrics hovered 45 seconds.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl space-y-3">
                      <span className="font-mono text-[8px] text-slate-500 block font-bold uppercase tracking-widest">// ACTIVE STREAM CONTRAST MATRIX</span>
                      <div className="space-y-2 font-mono text-[10.5px]">
                        <div className="flex justify-between text-slate-400">
                          <span>Dwell on Standard Panels:</span>
                          <strong className="text-white">12.5 seconds</strong>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Dwell on Color swatches:</span>
                          <strong className="text-cyan-primary">145 seconds (+1100% elevation)</strong>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Warranty spec dwell:</span>
                          <strong className="text-purple-400">65 seconds (+500% elevation)</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. DYNAMIC CUSTOMER PERSONAS DETAILS */}
                {expandedCardId === 'dynamic-personas' && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                      { 
                        title: 'The Sizing Hesitator', 
                        desc: 'Browses clothing catalogs deeply, wishlists items, adds one item to cart, but dwells 45 seconds on size matrices, exiting checkout.',
                        trigger: 'Triggers active Sieve stretch advisor overlay.'
                      },
                      { 
                        title: 'The Swatch Obsessive', 
                        desc: 'Bypasses black models, isolates views strictly to single colorways, clicks detail swatches repeatedly, zooms physical detail panels.',
                        trigger: 'Triggers pre-colored custom shipping guarantees.'
                      },
                      { 
                        title: 'The Specs Seeker', 
                        desc: 'Expirations focus on tech charts, copying product numbers, reading warranties, comparing compliance, disregard discount cues.',
                        trigger: 'Triggers iOS ecosystem spec compatibility checklist.'
                      },
                      { 
                        title: 'The Coupon Hunter', 
                        desc: 'Cart add performed quickly, but dwells intensely on empty voucher inputs, checking alternative competitor coupon directories.',
                        trigger: 'Triggers dynamic 24h scarcity bundle incentive.'
                      }
                    ].map((ps) => (
                      <div key={ps.title} className={`p-4 border rounded-xl flex flex-col justify-between text-left ${
                        theme === 'dark' ? 'bg-slate-950 border-slate-900 shadow-inner' : 'bg-slate-50 border-slate-200 shadow-sm'
                      }`}>
                        <div className="space-y-1.5">
                          <span className={`font-mono text-[8.5px] font-extrabold uppercase ${theme === 'dark' ? 'text-purple-400' : 'text-purple-700'}`}>CLUSTER PRO</span>
                          <strong className={`font-display text-xs font-black block ${theme === 'dark' ? 'text-slate-100' : 'text-[#0F172A]'}`}>{ps.title}</strong>
                          <p className={`font-sans text-[10px] leading-relaxed font-semibold ${theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'}`}>{ps.desc}</p>
                        </div>
                        <span className={`font-mono text-[9px] font-bold mt-3 block border-t pt-1.5 leading-none ${
                          theme === 'dark' ? 'text-cyan-400 border-slate-900' : 'text-cyan-705 border-slate-200'
                        }`}>{ps.trigger}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* 4. PURCHASE READINESS DETAILS */}
                {expandedCardId === 'purchase-scoring' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-8 space-y-4">
                      
                      {/* Dynamic Sliders sandbox */}
                      <div className={`space-y-3.5 p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-950/65 border-slate-900' : 'bg-slate-50 border-slate-200'}`}>
                        <span className={`font-mono text-[8.5px] font-bold block uppercase tracking-wider ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>// CUSTOMER METRICS CALIBRATOR PANEL</span>
                        
                        {/* Slide 1: Dwell */}
                        <div className="space-y-1">
                          <div className={`flex justify-between font-mono text-[10px] ${theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'}`}>
                            <span>Isolated item dwell time (seconds):</span>
                            <strong className="text-cyan-primary font-extrabold">{simDwell}s</strong>
                          </div>
                          <input 
                            type="range" 
                            min="10" 
                            max="240" 
                            value={simDwell} 
                            onChange={(e) => setSimDwell(parseInt(e.target.value))}
                            className="w-full accent-cyan-400 h-1 bg-slate-200 dark:bg-slate-850 rounded"
                          />
                        </div>

                        {/* Slide 2: Scroll deceleration */}
                        <div className="space-y-1">
                          <div className={`flex justify-between font-mono text-[10px] ${theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'}`}>
                            <span>Scroll speed deceleration coefficient:</span>
                            <strong className="text-purple-500 font-extrabold">{simScroll}% slowdown</strong>
                          </div>
                          <input 
                            type="range" 
                            min="5" 
                            max="45" 
                            value={simScroll} 
                            onChange={(e) => setSimScroll(parseInt(e.target.value))}
                            className="w-full accent-purple-500 h-1 bg-slate-200 dark:bg-slate-850 rounded"
                          />
                        </div>

                        {/* Toggle Check: SKU Copy */}
                        <div className={`flex items-center justify-between font-mono text-[10px] pt-2 border-t ${
                          theme === 'dark' ? 'text-slate-400 border-slate-900' : 'text-[#334155] border-slate-200'
                        }`}>
                          <span>Product SKU copy or spec highlight clip:</span>
                          <button
                            onClick={() => setSimSKUClip(!simSKUClip)}
                            className={`px-3 py-1 rounded text-[9.5px] font-bold cursor-pointer uppercase ${
                              simSKUClip ? 'bg-cyan-primary text-slate-950 font-black' : 'bg-slate-200 text-slate-500 dark:bg-slate-900'
                            }`}
                          >
                            {simSKUClip ? 'Active (+25)' : 'Inactive (0)'}
                          </button>
                        </div>

                      </div>
                    </div>

                    <div className={`md:col-span-4 rounded-xl p-4 border flex flex-col justify-between ${
                      theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-200 shadow-sm'
                    }`}>
                      <div>
                        <span className={`font-mono text-[8px] block font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>// COMPILED READINESS OUTCOME</span>
                        <div className="text-center py-5 space-y-1">
                          <span className={`font-display font-black text-4xl block transition-all ${simReadinessColor}`}>
                            {calculatedReadinessScore}%
                          </span>
                          <span className={`font-mono text-[9px] block tracking-widest font-black ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>PROBABILITY SCORE</span>
                        </div>
                      </div>
                      
                      <div className={`border-t pt-3 ${theme === 'dark' ? 'border-slate-900' : 'border-slate-200'}`}>
                        <span className={`font-mono text-[8px] block font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>Assessed Class Tier:</span>
                        <strong className={`font-mono text-[10px] block font-bold ${
                          theme === 'dark' ? simReadinessColor : simReadinessColor.replace('rose-400', 'rose-800').replace('amber-400', 'amber-800').replace('cyan-primary', 'cyan-950')
                        }`}>{simReadinessTier}</strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. NEXT BEST ACTION DETAILS */}
                {expandedCardId === 'next-action' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-7 space-y-4">
                      <p className={`font-sans text-xs leading-relaxed font-normal ${theme === 'dark' ? 'text-slate-400' : 'text-[#1E293B]'}`}>
                        Friction detection is only half the battle. IntentLens decodes why browsing halts and immediately executes specialized API webhook overrides inside your ad server, checkout page, or CRM system.
                      </p>

                      <div className="flex items-center gap-1.5 pt-1">
                        <span className={`font-mono text-[9px] ${theme === 'dark' ? 'text-slate-400' : 'text-[#475569]'}`}>Simulate customer blocker:</span>
                        {['Size', 'Warranty', 'Price'].map((obs) => (
                          <button
                            key={obs}
                            onClick={() => setSimNBAObstacle(obs as any)}
                            className={`px-2.5 py-1 rounded text-[9.5px] font-mono cursor-pointer transition-all ${
                              simNBAObstacle === obs
                                ? 'bg-purple-500 text-white font-extrabold shadow-sm'
                                : theme === 'dark'
                                  ? 'bg-slate-950 text-slate-400 border border-slate-900 hover:text-white'
                                  : 'bg-white text-[#334155] border border-slate-200 hover:bg-slate-50 shadow-sm'
                            }`}
                          >
                            {obs === 'Size' ? 'Fit Hesitations' : obs === 'Warranty' ? 'Compatibility Concerns' : 'Affordability / Price'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={`md:col-span-5 rounded-xl p-4 border space-y-3 flex flex-col justify-between ${
                      theme === 'dark' ? 'bg-slate-950/90 border-slate-900' : 'bg-slate-50 border-slate-200 shadow-sm'
                    }`}>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className={`font-mono text-[8px] font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-purple-400' : 'text-purple-700'}`}>// ROUTED ACTION CO-PILOT OVERRIDE</span>
                          <span className="font-mono text-[8px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.2 rounded font-extrabold uppercase animate-pulse">DISPATCH READY</span>
                        </div>
                        
                        <h5 className={`font-display font-black text-xs mt-2 block ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-800'}`}>
                          {simNBAObstacle === 'Size' ? (
                            'Execute "Fit-Pro Sizing Advisor Check" popup + stretch guarantee.'
                          ) : simNBAObstacle === 'Warranty' ? (
                            'Inject iOS ecosystem spec sheets and 2-year wear-proof policy.'
                          ) : (
                            'Trigger "Buy 2 and get complementary items" dynamic discount slider.'
                          )}
                        </h5>
                      </div>

                      <p className={`font-sans text-[10px] border-t pt-2 leading-snug font-medium ${
                        theme === 'dark' ? 'text-slate-500 border-slate-900' : 'text-[#475569] border-slate-200'
                      }`}>
                        {simNBAObstacle === 'Size' ? (
                          'Calculated to reduce sizing bounce rate by 42.5%.'
                        ) : simNBAObstacle === 'Warranty' ? (
                          'Secures device integrations and limits warranty hesitation.'
                        ) : (
                          'Offsets immediate coupon hunting by bundling complementary units.'
                        )}
                      </p>
                    </div>
                  </div>
                )}

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
