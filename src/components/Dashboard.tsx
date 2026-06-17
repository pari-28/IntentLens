import { useState, useEffect } from 'react';
import { SAMPLE_PROFILES, CustomerProfile, TimelineEvent } from '../types';
import { 
  Sparkles, 
  Activity, 
  Database, 
  ChevronRight, 
  Gauge, 
  AlertOctagon, 
  Lightbulb, 
  TrendingUp, 
  Bot,
  RotateCcw,
  CheckCircle,
  Clock,
  ExternalLink,
  ShieldAlert,
  Send,
  MousePointer,
  HelpCircle,
  TrendingDown,
  ShoppingBag,
  ArrowRight,
  Search,
  Heart,
  BarChart3,
  Zap,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  theme: 'light' | 'dark';
}

function computeDynamicIntentScore(profile: CustomerProfile): number {
  if (profile.id === 'customer-a-earbuds') {
    const points = profile.revisitedCount * 4 + profile.wishlistedItemsCount * 5 + profile.addedToCartCount * 10 + profile.comparedProductsCount * 2;
    return Math.min(100, Math.max(10, Math.round(51 + points + (profile.signalBoost || 0))));
  } else if (profile.id === 'customer-b-fashion') {
    const points = profile.revisitedCount * 3 + profile.wishlistedItemsCount * 2 + profile.addedToCartCount * 10 + profile.comparedProductsCount * 1;
    return Math.min(100, Math.max(10, Math.round(25 + points + (profile.signalBoost || 0))));
  } else if (profile.id === 'customer-c-budget') {
    const points = (profile.couponClicksCount || 18) * 1.5 + profile.wishlistedItemsCount * 3 + profile.addedToCartCount * 5 + profile.comparedProductsCount * 0.5;
    return Math.min(100, Math.max(10, Math.round(13.5 + points + (profile.signalBoost || 0))));
  }
  return Math.min(100, Math.max(10, Math.round(50 + (profile.signalBoost || 0))));
}

export default function Dashboard({ theme }: DashboardProps) {
  // Statistical live trend indicators helper (Requirement #2)
  const renderDelta = (currentVal: number, prevVal: number | undefined) => {
    if (prevVal === undefined || currentVal === prevVal) return null;
    const diff = currentVal - prevVal;
    if (diff > 0) {
      return (
        <span className="inline-flex items-center text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded ml-1 animate-pulse">
          ↑ +{diff}
        </span>
      );
    } else if (diff < 0) {
      return (
        <span className="inline-flex items-center text-[9px] font-mono font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded ml-1 animate-pulse">
          ↓ {diff}
        </span>
      );
    }
    return null;
  };

  // Load profiles into state with programmatically computed score
  const [profiles, setProfiles] = useState<CustomerProfile[]>(() => {
    const original = JSON.parse(JSON.stringify(SAMPLE_PROFILES));
    return original.map((p: CustomerProfile) => ({
      ...p,
      intentScore: computeDynamicIntentScore(p)
    }));
  });
  const [selectedProfileId, setSelectedProfileId] = useState<string>('customer-a-earbuds');
  const [activeProfile, setActiveProfile] = useState<CustomerProfile>(profiles[0]);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState<number>(0);
  
  // Simulation & Loader States
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isGeneratingInsights, setIsGeneratingInsights] = useState<boolean>(false);
  const [isPredictingIntent, setIsPredictingIntent] = useState<boolean>(false);
  const [analysisPulse, setAnalysisPulse] = useState<boolean>(false);
  const [insightsUnlocked, setInsightsUnlocked] = useState<boolean>(true);
  const [predictedResult, setPredictedResult] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [simulatedAction, setSimulatedAction] = useState<string>('Color Hover');
  const [customSignalLog, setCustomSignalLog] = useState<string[]>([]);
  const [overrideDispatched, setOverrideDispatched] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'timeline' | 'reasoning'>('timeline');

  // Premium Hackathon Enhancements States
  const [animatedIntentScore, setAnimatedIntentScore] = useState<number>(0);
  const [prevStats, setPrevStats] = useState<{
    id: string;
    totalViews: number;
    comparedProductsCount: number;
    wishlistedItemsCount: number;
    revisitedCount: number;
    addedToCartCount: number;
    couponClicksCount: number;
    intentScore: number;
  } | null>(null);
  
  // AI Ingestion Sequencer
  const [aiSequenceActive, setAiSequenceActive] = useState<boolean>(false);
  const [aiSequenceStep, setAiSequenceStep] = useState<number>(0);
  const [aiSequenceText, setAiSequenceText] = useState<string>('');
  
  // Highlighting AI Insight Cards
  const [selectedInsightCard, setSelectedInsightCard] = useState<string>('hidden-preferences');

  // Interactive comparative slider
  const [beforeAfterMode, setBeforeAfterMode] = useState<'before' | 'after'>('after');
  
  // Selected recommendation action simulation
  const [activeRecommendation, setActiveRecommendation] = useState<string>('notification');

  // Guided hackathon demo mode states
  const [demoActive, setDemoActive] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(0);

  // Dynamic counter metrics on the dashboard that increment
  const [conversionMultiplier, setConversionMultiplier] = useState<number>(0);
  const [cartAbandonmentReduction, setCartAbandonmentReduction] = useState<number>(0);
  const [engagementRateBoost, setEngagementRateBoost] = useState<number>(0);
  const [roiPercentageIncrease, setRoiPercentageIncrease] = useState<number>(0);

  // Synchronize when selection shifts
  useEffect(() => {
    if (activeProfile && activeProfile.id !== selectedProfileId) {
      const oldCompared = activeProfile.id === 'customer-c-budget' ? (activeProfile.couponClicksCount || 18) : activeProfile.comparedProductsCount;
      setPrevStats({
        id: activeProfile.id,
        totalViews: activeProfile.totalViews,
        comparedProductsCount: oldCompared,
        wishlistedItemsCount: activeProfile.wishlistedItemsCount,
        revisitedCount: activeProfile.revisitedCount,
        addedToCartCount: activeProfile.addedToCartCount,
        couponClicksCount: activeProfile.couponClicksCount || 18,
        intentScore: activeProfile.intentScore
      });
    }

    const found = profiles.find(p => p.id === selectedProfileId);
    if (found) {
      setActiveProfile(found);
      setActiveTimelineIndex(0);
      setOverrideDispatched(false);
      setPredictedResult(null);
    }
  }, [selectedProfileId, profiles]);

  // Effect to animate impact stats on load
  useEffect(() => {
    const duration = 2000;
    const startTime = performance.now();
    let frameId: number;

    const animateStats = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress * (2 - progress);

      setConversionMultiplier(Math.floor(ease * 28));
      setCartAbandonmentReduction(Math.floor(ease * 22));
      setEngagementRateBoost(Math.floor(ease * 35));
      setRoiPercentageIncrease(Math.floor(ease * 18));

      if (progress < 1) {
        frameId = requestAnimationFrame(animateStats);
      }
    };

    frameId = requestAnimationFrame(animateStats);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Intent score count up animation handler
  useEffect(() => {
    let start = 0;
    const end = activeProfile.intentScore;
    const duration = 1200; // 1.2s smooth rise
    const startTime = performance.now();
    let animationFrameId: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad
      
      setAnimatedIntentScore(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setAnimatedIntentScore(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [activeProfile.id, activeProfile.intentScore, isAnalyzing]);

  // Show fleeting toast notifications
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Reset telemetry
  const handleResetSimulation = () => {
    const originalProfiles = JSON.parse(JSON.stringify(SAMPLE_PROFILES)).map((p: CustomerProfile) => ({
      ...p,
      intentScore: computeDynamicIntentScore(p)
    }));
    setProfiles(originalProfiles);
    setCustomSignalLog([]);
    setOverrideDispatched(false);
    setPredictedResult(null);
    setInsightsUnlocked(true);
    triggerToast("Dashboard parameters reset to platform defaults.");
  };

  // Custom live clickstream injector
  const handleSimulateSignal = () => {
    let actionName = '';
    let rawSigs: string[] = [];
    let inference = '';
    let scoreBoost = 0;

    switch (simulatedAction) {
      case 'Color Hover':
        actionName = `Hovered \& zoomed ${activeProfile.preferredColor} swatch for 10s`;
        rawSigs = [
          `Viewport center focused on colorway SKU`,
          `Dwell time inside swatch node: 10450ms`,
          `Computed affinity: High aesthetic emphasis`
        ];
        inference = `Re-verifies severe color preference constraint centered on ${activeProfile.preferredColor}.`;
        scoreBoost = 3;
        break;
      case 'Specs Copy':
        actionName = 'Copied product specifications matrix to clipboard';
        rawSigs = [
          `Clipboard event intercepted: CLIPBOARD_COPY`,
          `Target element parsed: table.specs-matrix`,
          `Copied text matching dimensions/capabilities`
        ];
        inference = 'High-intent validation active. Candidate is sizing product characteristics with alternative tabs.';
        scoreBoost = 4;
        break;
      case 'Sizing Hesitation':
        actionName = 'Double-linked sizing advisor and returned to catalog';
        rawSigs = [
          `Tap event caught on .stretch_metrics_box`,
          `Scroll dwell: 45s on size standardizations`,
          `Cursor deceleration of 80% on dropdown selector`
        ];
        inference = 'Awaiting fit/sizing safety reinforcement. Primary conversion friction detected.';
        scoreBoost = -2;
        break;
      case 'Alternative Check':
        actionName = 'Checked alternate competitor reviews comparison tab';
        rawSigs = [
          `Window visibility event: tab_blur`,
          `Dwell elsewhere: 18 seconds`,
          `Returned with active clipboard focus`
        ];
        inference = 'Actively comparing price threshold matches or coupon availability elsewhere.';
        scoreBoost = -1;
        break;
      default:
        actionName = 'Interacted with dynamic specifications carousel';
        rawSigs = [`Carousel swipe event logged`, `Rotation dwell multiplier: 1.2x`];
        inference = 'Engaged with visual content arrays.';
        scoreBoost = 1;
    }

    const newEvent: TimelineEvent = {
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      action: actionName,
      platform: 'Mobile Web',
      rawSignals: rawSigs,
      intentInference: inference,
      impactLevel: 'high',
      durationSeconds: 10
    };

    const updatedProfiles = profiles.map(p => {
      if (p.id === activeProfile.id) {
        const nextBoost = (p.signalBoost || 0) + scoreBoost;
        const updatedP = {
          ...p,
          signalBoost: nextBoost,
          timeline: [newEvent, ...p.timeline]
        };
        updatedP.intentScore = computeDynamicIntentScore(updatedP);
        return updatedP;
      }
      return p;
    });

    setProfiles(updatedProfiles);
    setCustomSignalLog([`[EVENT INGESTED] -> "${actionName}" at ${newEvent.time}`, ...customSignalLog]);
    triggerToast(`Signal Ingested: ${actionName} (+${scoreBoost}% Intent Score)`);
  };

  // Sequenced AI Processing Action representing realistic processing phases requested by the user
  const runAIProcessing = (completionHook: () => void) => {
    setAiSequenceActive(true);
    setAiSequenceStep(0);
    setAnimatedIntentScore(0); // dynamic reset so it counts up beautifully on complete
    
    const messages = [
      "Collecting behavioral signals...",
      "Analyzing customer journey...",
      "Detecting hidden preferences...",
      "Calculating intent score...",
      "Generating marketing recommendations..."
    ];
    
    setAiSequenceText(messages[0]);
    
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < messages.length) {
        setAiSequenceStep(step);
        setAiSequenceText(messages[step]);
      } else {
        clearInterval(interval);
        setAiSequenceActive(false);
        completionHook();
      }
    }, 500); // 2.5 seconds total
  };

  // Dispatch API Override click
  const handleDispatchOverride = () => {
    setIsAnalyzing(true);
    runAIProcessing(() => {
      setOverrideDispatched(true);
      setIsAnalyzing(false);
      triggerToast("CRM Next Best Action dispatched successfully!");
    });
  };

  // Interactive Demo Mode: 1. Analyze Customer with AI Animation
  const runAnalyzeCustomer = () => {
    setIsAnalyzing(true);
    setPredictedResult(null);
    triggerToast("System: Initializing real-time coordinate scan...");
    runAIProcessing(() => {
      setIsAnalyzing(false);
      setAnalysisPulse(true);
      setTimeout(() => setAnalysisPulse(false), 2000);
      
      let result = "";
      if (activeProfile.id === 'customer-a-earbuds') {
        result = "Analysis Outcome: Customer repeatedly focused on pink color-swatch elements and magnified Pink details 5 times. High-precision coordinate tracker indicates strong Pink preference signals.";
      } else if (activeProfile.id === 'customer-b-fashion') {
        result = "Analysis Outcome: Extensive style exploration detected. Scanned 120 apparel entries with significant visual dwell times on style designs.";
      } else {
        result = "Analysis Outcome: Mass-market search active with 50 products browsed. Extremely high density of discount and coupon coordinate elements clicked.";
      }
      setPredictedResult(result);
      triggerToast("Ingestion analysis complete! Baseline intent map synced.");
    });
  };

  // Interactive Demo Mode: 2. Generate Insights with AI Animation
  const runGenerateInsights = () => {
    setIsGeneratingInsights(true);
    setPredictedResult(null);
    setInsightsUnlocked(false);
    triggerToast("System: Initializing multi-vector affinity synthesis...");
    runAIProcessing(() => {
      setIsGeneratingInsights(false);
      setInsightsUnlocked(true);
      
      let result = "";
      if (activeProfile.id === 'customer-a-earbuds') {
        result = "Generated Insights: Customer repeatedly revisited pink variants and demonstrated strong engagement with products within the ₹2000–₹3000 range.";
      } else if (activeProfile.id === 'customer-b-fashion') {
        result = "Generated Insights: Customer demonstrated strong affinity for floral-patterned pink dresses with V-Neck specification, but exited checkout at the sizing selection drop.";
      } else {
        result = "Generated Insights: Customer focused heavily on price tiers under ₹1000 and demonstrated intense thrift activity with 18 distinct coupon/discount button clicks.";
      }
      setPredictedResult(result);
      triggerToast("Success: Micro-affinities & style-motifs indexed!");
    });
  };

  // Interactive Demo Mode: 3. Predict Intent with AI Animation
  const runPredictIntent = () => {
    setIsPredictingIntent(true);
    setPredictedResult(null);
    triggerToast("System: Running predictive checkout probability modeling...");
    runAIProcessing(() => {
      setIsPredictingIntent(false);
      
      let result = "";
      if (activeProfile.id === 'customer-a-earbuds') {
        result = "Predicted Intent: Will checkout IMMEDIATELY if Pink variant triggers push notification discount code.";
      } else if (activeProfile.id === 'customer-b-fashion') {
        result = "Predicted Intent: Will EXIT session if forced to select static sizing without clear V-Neck length assurances.";
      } else {
        result = "Predicted Intent: Will checkout IMMEDIATELY if customized Under ₹1000 coupon code is injected to resolve budget barrier.";
      }
      setPredictedResult(result);
      triggerToast("Intent prediction compiled successfully!");
    });
  };

  // Profile switching handler with automatic notifications
  const handleProfileChange = (id: string) => {
    if (id === selectedProfileId) return;
    setSelectedProfileId(id);
    triggerToast(`Switched telemetry stream to ${id === 'customer-a-earbuds' ? 'Customer A (Earbud Shopper)' : id === 'customer-b-fashion' ? 'Customer B (Fashion Shopper)' : 'Customer C (Budget Buyer)'}`);
  };

  // Guided hackathon demo controls
  const handleStartDemo = () => {
    setDemoActive(true);
    setDemoStep(1);
    setSelectedProfileId('customer-a-earbuds');
    setSelectedInsightCard('hidden-preferences');
    triggerToast("Walkthrough: Initiated Step 1 (Customer behavior collection).");
  };

  const handleNextDemoStep = () => {
    if (demoStep === 1) {
      setDemoStep(2);
      // Run intent detection count-up
      const found = profiles.find(p => p.id === 'customer-a-earbuds');
      if (found) {
        setAnimatedIntentScore(0);
        setTimeout(() => setAnimatedIntentScore(found.intentScore), 150);
      }
      triggerToast("Walkthrough: Initiated Step 2 (Real-time intent detection).");
    } else if (demoStep === 2) {
      setDemoStep(3);
      setSelectedProfileId('customer-b-fashion');
      setSelectedInsightCard('hidden-preferences');
      triggerToast("Walkthrough: Initiated Step 3 (Hidden preference discovery).");
    } else if (demoStep === 3) {
      setDemoStep(4);
      setSelectedInsightCard('purchase-barriers');
      triggerToast("Walkthrough: Initiated Step 4 (Purchase barrier identification).");
    } else if (demoStep === 4) {
      setDemoStep(5);
      setSelectedInsightCard('next-best-action');
      const el = document.getElementById('before-after-sec');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      triggerToast("Walkthrough: Initiated Step 5 (Marketing intelligence generation).");
    } else {
      setDemoActive(false);
      setDemoStep(0);
      triggerToast("Walkthrough complete! Premium intelligence pipeline active.");
    }
  };

  const handleExitDemo = () => {
    setDemoActive(false);
    setDemoStep(0);
    triggerToast("System: Walkthrough guide mode terminated.");
  };

  // Circular gauge config
  const gaugeRadius = 40;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const strokeOffset = gaugeCircumference - (activeProfile.intentScore / 100) * gaugeCircumference;

  // Compile Readiness Tiers
  let readinessTier = 'Cold Evaluator';
  let readinessTone = 'text-cyan-primary border-cyan-primary/20 bg-cyan-primary/5';
  if (activeProfile.intentScore >= 90) {
    readinessTier = 'HOT (Immediate Checkout)';
    readinessTone = 'text-rose-400 border-rose-500/20 bg-rose-500/5 glow-rose-sm';
  } else if (activeProfile.intentScore >= 75) {
    readinessTier = 'WARM (Active Evaluation)';
    readinessTone = 'text-amber-400 border-amber-500/20 bg-amber-500/5';
  } else {
    readinessTier = 'COLD (Broad Researching)';
    readinessTone = 'text-slate-400 border-slate-700 bg-slate-900/40';
  }

  return (
    <section id="dashboard" className={`py-20 md:py-24 select-none border-t border-b transition-colors duration-300 relative ${
      theme === 'dark' 
        ? 'bg-[#0B0F1A]/70 border-slate-900' 
        : 'bg-slate-50/70 border-slate-200'
    }`}>
      
      {/* Simulation Toast Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3.5 rounded-xl border border-purple-500/30 bg-slate-950 text-purple-300 shadow-2xl font-mono text-xs max-w-md"
          >
            <Activity className="w-4 h-4 text-cyan-primary animate-spin" />
            <div className="text-left font-sans">
              <strong className="block font-mono text-[8px] text-cyan-primary uppercase tracking-widest leading-none mb-1">INTENTLENS STREAM AGENT</strong>
              <span>{toastMessage}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider text-purple-400 bg-purple-500/10 uppercase font-mono">
              Working AI Demo Suite
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider text-cyan-400 bg-cyan-500/10 uppercase font-mono">
              Powered by Simulated Behavioral Data
            </span>
          </div>
          <h2 id="working-dashboard-hdr" className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-slate-950'
          }`}>
            Interactive Customer <span className="bg-gradient-to-r from-purple-primary via-fuchsia-500 to-cyan-primary bg-clip-text text-transparent font-black">Journey Simulator</span>
          </h2>
          <p className={`font-sans text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Experience IntentLens in real-time. Switch between simulated target profiles, inject raw behavioral traces, and run predictive AI models instantly.
          </p>

          {/* Demo Mode Banner (Requirement #7) */}
          <div className="mt-6 p-4 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 font-sans text-xs flex items-center justify-center gap-3 max-w-4xl mx-auto shadow-[0_0_20px_rgba(99,102,241,0.05)]">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse flex-shrink-0" />
            <span className="font-semibold text-center leading-relaxed">
              This interactive prototype uses simulated behavioral datasets to demonstrate how IntentLens transforms customer actions into marketing intelligence.
            </span>
          </div>
          <div className="mt-5 flex justify-center">
            <button
              id="presentation-tour-btn"
              onClick={handleStartDemo}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 via-purple-primary to-cyan-primary text-slate-950 font-display font-black text-[11px] uppercase tracking-wider cursor-pointer border-transparent hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] border"
            >
              <Bot className="w-4 h-4 animate-bounce text-slate-950" />
              <span>▶ Launch IntentLens Experience</span>
            </button>
          </div>
        </div>

        {/* 1. INTERACTIVE DEMO MODE CONTROLS */}
        <div className={`mb-10 p-5 rounded-2xl border transition-all ${
          theme === 'dark' 
            ? 'bg-slate-950/80 border-slate-900 shadow-xl' 
            : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-500/10 mb-5">
            <div>
              <span className={`font-mono text-[8px] border px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold ${
                theme === 'dark'
                  ? 'text-cyan-primary border-cyan-500/20 bg-cyan-primary/5'
                  : 'text-cyan-700 border-cyan-200 bg-cyan-50'
              }`}>
                Live Console Execution
              </span>
              <h3 className={`font-display font-black text-sm tracking-widest mt-1.5 uppercase ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>
                Interactive Engine Playbook
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-mono text-[10px] ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>Telemetry Stream:</span>
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                ONLINE
              </span>
            </div>
          </div>

          {/* Interactive Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {/* Button 1: Analyze */}
            <button
              onClick={runAnalyzeCustomer}
              disabled={isAnalyzing}
              className={`relative px-4 py-3.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between overflow-hidden outline-none ${
                isAnalyzing
                  ? 'border-cyan-primary/50 bg-cyan-primary/5 text-cyan-primary scale-[0.98]'
                  : theme === 'dark'
                    ? 'bg-slate-950 border-slate-900 text-slate-300 hover:border-slate-800 hover:bg-slate-900/50 hover:text-white'
                    : 'bg-slate-50 border-slate-200 text-[#1E293B] hover:bg-slate-100'
              }`}
            >
              {isAnalyzing && (
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-primary/5 animate-pulse" />
              )}
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isAnalyzing ? 'bg-cyan-primary text-slate-950 animate-spin' : 'bg-cyan-primary/10 text-cyan-primary'}`}>
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <strong className={`block text-xs font-display uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>1. Analyze Customer</strong>
                  <span className={`font-mono text-[9px] ${theme === 'dark' ? 'opacity-70 text-slate-400' : 'text-[#475569]'}`}>Parse raw clickstream coords</span>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${isAnalyzing ? 'rotate-90 text-cyan-primary' : 'text-slate-500'}`} />
            </button>

            {/* Button 2: Generate Insights */}
            <button
              onClick={runGenerateInsights}
              disabled={isGeneratingInsights}
              className={`relative px-4 py-3.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between overflow-hidden outline-none ${
                isGeneratingInsights
                  ? 'border-purple-primary/50 bg-purple-primary/5 text-purple-400 scale-[0.98]'
                  : theme === 'dark'
                    ? 'bg-slate-950 border-slate-900 text-slate-300 hover:border-slate-800 hover:bg-slate-900/50 hover:text-white'
                    : 'bg-slate-50 border-slate-200 text-[#1E293B] hover:bg-slate-100'
              }`}
            >
              {isGeneratingInsights && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-primary/5 to-pink-500/5 animate-pulse" />
              )}
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isGeneratingInsights ? 'bg-purple-primary text-slate-950 animate-bounce' : 'bg-purple-500/10 text-purple-400'}`}>
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <strong className={`block text-xs font-display uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>2. Generate Insights</strong>
                  <span className={`font-mono text-[9px] ${theme === 'dark' ? 'opacity-70 text-slate-400' : 'text-[#475569]'}`}>Synthesize hidden affinities</span>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${isGeneratingInsights ? 'rotate-90 text-purple-primary' : 'text-slate-500'}`} />
            </button>

            {/* Button 3: Predict Intent */}
            <button
              onClick={runPredictIntent}
              disabled={isPredictingIntent}
              className={`relative px-4 py-3.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between overflow-hidden outline-none ${
                isPredictingIntent
                  ? 'border-pink-500/50 bg-pink-500/5 text-pink-400 scale-[0.98]'
                  : theme === 'dark'
                    ? 'bg-slate-950 border-slate-900 text-slate-300 hover:border-slate-800 hover:bg-slate-900/50 hover:text-white'
                    : 'bg-slate-50 border-slate-200 text-[#1E293B] hover:bg-slate-100'
              }`}
            >
              {isPredictingIntent && (
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-rose-500/5 animate-pulse" />
              )}
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isPredictingIntent ? 'bg-pink-500 text-white animate-pulse' : 'bg-pink-505/10 text-pink-500'}`}>
                  <Gauge className="w-4 h-4" />
                </div>
                <div>
                  <strong className={`block text-xs font-display uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>3. Predict Intent</strong>
                  <span className={`font-mono text-[9px] ${theme === 'dark' ? 'opacity-70 text-slate-400' : 'text-[#475569]'}`}>Query decision trees</span>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${isPredictingIntent ? 'rotate-90 text-pink-400' : 'text-slate-500'}`} />
            </button>
          </div>

          {/* AI Resulting Outcome Panel */}
          <AnimatePresence mode="wait">
            {predictedResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`mt-4 p-4 rounded-xl text-left border ${
                  theme === 'dark'
                    ? 'bg-purple-500/5 border-purple-primary/20 text-purple-300'
                    : 'bg-purple-50 border-purple-200 text-[#1E293B]'
                }`}
              >
                <div className={`flex items-center gap-2 mb-2 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-800'}`}>
                  <Bot className="w-4 h-4 animate-bounce" />
                  <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest">PROBABILITY EXTRAPOLATION RESULT</span>
                </div>
                <p className={`font-sans text-xs font-medium leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-[#1E293B]'}`}>
                  {predictedResult}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 2. CUSTOMER JOURNEY SIMULATOR SELECTOR BAR (Requirement #1, #3, #4, #6) */}
        <div className="text-left mb-6">
          <span className={`font-mono text-[8px] uppercase tracking-widest font-black block ${theme === 'dark' ? 'text-indigo-400' : 'text-indigo-700'}`}>// Interactive Journey Simulator</span>
          <h3 className={`font-display font-black text-lg uppercase tracking-wider mt-1 ${theme === 'dark' ? 'text-white' : 'text-slate-950'}`}>
            Select Customer Telemetry Scenario
          </h3>
          <p className={`font-sans text-xs mt-1 ${theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'}`}>
            Click on a customer profile card to instantly hot-reload their real-time telemetry stream, behavioral charts, and inferred recommendations.
          </p>
        </div>

        {/* Customer Profile Cards Grid (Requirement #1) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {profiles.map((p) => {
            const isSelected = selectedProfileId === p.id;
            const isA = p.id === 'customer-a-earbuds';
            const isB = p.id === 'customer-b-fashion';
            const isC = p.id === 'customer-c-budget';
            
            // Custom stats & taglines mapping
            const roleName = isA ? "Earbud Shopper" : isB ? "Fashion Shopper" : "Budget Buyer";
            const labelChar = isA ? "A" : isB ? "B" : "C";
            const budgetVal = p.budgetRange;
            const viewsVal = p.totalViews;
            const wishlistVal = p.wishlistedItemsCount;

            return (
              <motion.button
                layout
                id={`sim-profile-card-${p.id}`}
                key={p.id}
                onClick={() => handleProfileChange(p.id)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`relative p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 outline-none w-full flex flex-col justify-between overflow-hidden ${
                  isSelected
                    ? theme === 'dark'
                      ? 'border-cyan-primary bg-slate-900/90 text-white shadow-[0_0_20px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/20'
                      : 'border-indigo-600 bg-indigo-50/60 shadow-md text-[#0F172A] ring-1 ring-indigo-500/20'
                    : theme === 'dark'
                      ? 'border-slate-850 bg-slate-950/40 text-slate-400 hover:bg-slate-900/60 hover:border-slate-800'
                      : 'border-slate-200 bg-white text-[#334155] hover:bg-slate-50 shadow-sm'
                }`}
              >
                {/* Background soft glow when selected */}
                {isSelected && (
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr ${p.avatarColor}/5 blur-[25px] pointer-events-none`} />
                )}
                
                <div className="w-full">
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4 w-full border-b border-slate-500/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className={`w-9 h-9 rounded-xl font-display font-black text-sm flex items-center justify-center bg-gradient-to-tr ${p.avatarColor} text-slate-950 shadow-sm`}>
                        {labelChar}
                      </span>
                      <div>
                        <span className={`font-mono text-[8px] block uppercase font-bold tracking-widest leading-none mb-1 ${
                          theme === 'dark' ? 'text-fuchsia-400' : 'text-fuchsia-700'
                        }`}>
                          Customer {labelChar}
                        </span>
                        <h4 className={`font-display text-sm font-black tracking-tight ${
                          isSelected 
                            ? (theme === 'dark' ? 'text-white' : 'text-[#0F172A]') 
                            : (theme === 'dark' ? 'text-slate-400' : 'text-[#334155]')
                        }`}>
                          {roleName}
                        </h4>
                      </div>
                    </div>
                    
                    {/* Intent Score Badge */}
                    <div className="text-right">
                      <span className={`font-mono text-[7px] block uppercase font-bold tracking-widest ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>Intent Score</span>
                      <span className={`font-mono text-base font-extrabold ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}`}>
                        {p.intentScore}
                      </span>
                    </div>
                  </div>

                  {/* Card Stats Grid (Requirement #1 values) */}
                  <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-left">
                    <div>
                      <span className={`font-mono text-[7px] block uppercase font-bold leading-none mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>Total Views</span>
                      <strong className={`font-mono text-xs ${
                        isSelected 
                          ? (theme === 'dark' ? 'text-slate-200' : 'text-[#1E293B]') 
                          : (theme === 'dark' ? 'text-slate-500' : 'text-[#475569]')
                      }`}>
                        {viewsVal} Views
                      </strong>
                    </div>
                    <div>
                      <span className={`font-mono text-[7px] block uppercase font-bold leading-none mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>Wishlist Activity</span>
                      <strong className={`font-mono text-xs ${
                        isSelected 
                          ? (theme === 'dark' ? 'text-slate-200' : 'text-[#1E293B]') 
                          : (theme === 'dark' ? 'text-slate-500' : 'text-[#475569]')
                      }`}>
                        {wishlistVal} saved
                      </strong>
                    </div>
                    <div className="col-span-2 border-t border-slate-500/10 pt-2 custom-b-pt mt-1">
                      <span className={`font-mono text-[7px] block uppercase font-bold leading-none mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-[#475569]'}`}>Budget Range</span>
                      <strong className={`font-sans text-xs font-bold ${
                        isSelected 
                          ? (theme === 'dark' ? 'text-slate-100' : 'text-[#0F172A]') 
                          : (theme === 'dark' ? 'text-slate-500' : 'text-[#475569]')
                      }`}>
                        {budgetVal}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Animated progress indicator line */}
                {isSelected && (
                  <motion.div
                    layoutId="active-profile-glow"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-primary via-purple-primary to-pink-500"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* AI Generated Insights Console with Explain Why (Requirement #3 & #4) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`insights-console-${selectedProfileId}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`p-5 rounded-2xl border transition-all text-left relative overflow-hidden mb-6 shadow-xl ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-[#0c0f20] to-slate-950 border-purple-500/20 shadow-[0_0_30px_rgba(147,51,234,0.06)]'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/5 blur-[40px] pointer-events-none" />
            
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-500/10 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-400">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div>
                  <span className={`font-mono text-[8px] block uppercase tracking-widest font-bold leading-none mb-0.5 ${
                    theme === 'dark' ? 'text-purple-400' : 'text-purple-700'
                  }`}>// Cognitive Intelligence</span>
                  <h4 className={`font-display font-extrabold text-sm uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>
                    AI Generated Insights
                  </h4>
                </div>
              </div>
              <span className={`font-mono text-[8.5px] border px-2.5 py-1 rounded-full uppercase font-black ${
                theme === 'dark'
                  ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                  : 'bg-purple-50 border-purple-200 text-purple-700'
              }`}>
                Insight Engine Active
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              
              {/* Insight Description */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <span className={`font-mono text-[8px] uppercase tracking-widest block font-extrabold mb-1.5 ${
                    theme === 'dark' ? 'text-cyan-primary' : 'text-cyan-700'
                  }`}>// Deep Behavior Diagnosis</span>
                  <p className={`font-sans text-sm sm:text-base font-extrabold leading-relaxed ${theme === 'dark' ? 'text-slate-100' : 'text-[#1E293B]'}`}>
                    {selectedProfileId === 'customer-a-earbuds' && "Detected repeated engagement with pink product variants despite limited inventory exposure."}
                    {selectedProfileId === 'customer-b-fashion' && "Detected strong preference for floral V-neck dresses within the ₹1500–₹2500 range."}
                    {selectedProfileId === 'customer-c-budget' && "Detected high price sensitivity and coupon-driven behavior."}
                  </p>
                  <p className={`text-[11px] font-sans mt-2.5 leading-normal ${theme === 'dark' ? 'text-slate-400' : 'text-[#475569]'}`}>
                    Correlated with standard baseline segments in real-time. Calculated across a dataset pool of <span className={`${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'} font-mono font-bold`}>{activeProfile.totalViews}</span> active clickstream signals.
                  </p>
                </div>
                <div className={`flex items-center gap-2 mt-4 pt-3.5 border-t font-mono text-[9px] ${
                  theme === 'dark' ? 'border-slate-500/10 text-slate-500' : 'border-slate-200 text-[#475569]'
                }`}>
                  <Zap className="w-3.5 h-3.5 text-purple-500" />
                  <span>Segment: <strong className={`uppercase font-black ${theme === 'dark' ? 'text-fuchsia-400' : 'text-fuchsia-700'}`}>{activeProfile.id}</strong></span>
                </div>
              </div>

              {/* Explain Why section (Requirement #4) */}
              <div className={`lg:col-span-4 p-4 rounded-xl text-left flex flex-col justify-between leading-normal ${
                theme === 'dark' ? 'bg-slate-950/50 border-slate-900 shadow-inner' : 'bg-slate-900 border-slate-800 shadow-md text-white'
              }`}>
                <div>
                  <span className="font-mono text-[7px] text-fuchsia-400 block uppercase font-bold tracking-widest mb-1 leading-none">
                    {selectedProfileId === 'customer-a-earbuds' && "Pink Preference Confidence"}
                    {selectedProfileId === 'customer-b-fashion' && "Floral Motif Confidence"}
                    {selectedProfileId === 'customer-c-budget' && "Price Threshold Sensitivity"}
                  </span>
                  
                  <div className="flex items-baseline gap-1.5 mb-2 border-b border-slate-500/5 pb-2">
                    <strong className="text-xl font-black font-mono text-white leading-none">
                      {selectedProfileId === 'customer-a-earbuds' && "98%"}
                      {selectedProfileId === 'customer-b-fashion' && "95%"}
                      {selectedProfileId === 'customer-c-budget' && "92%"}
                    </strong>
                    <span className="text-[9px] text-emerald-400 font-mono">Statistical Confidence</span>
                  </div>

                  <span className="font-mono text-[7.5px] text-slate-400 block uppercase font-bold tracking-widest mb-1.5">
                    WHY THIS INSIGHT WAS GENERATED
                  </span>
                  
                  <ul className="space-y-1.5 text-[10.5px] text-[#CBD5E1] font-sans font-medium">
                    {selectedProfileId === 'customer-a-earbuds' && (
                      <>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>5 repeat visits to pink variants</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>Wishlist activity on pink items</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>Product comparison behavior</span>
                        </li>
                      </>
                    )}
                    {selectedProfileId === 'customer-b-fashion' && (
                      <>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>120 total dresses views</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>12 V-Neck floral wishlist saves</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>Checkout dropped on sizes grid</span>
                        </li>
                      </>
                    )}
                    {selectedProfileId === 'customer-c-budget' && (
                      <>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>18 distinct coupon click tryouts</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>5 budget alternative model saves</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mr-0.5">✓</span>
                          <span>Zero added-to-cart over ₹1000</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dynamic Recommendation Engine Area (Requirement #6) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`marketing-action-${selectedProfileId}`}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.25 }}
            className={`p-5 rounded-2xl border text-left relative overflow-hidden mb-8 shadow-xl ${
              theme === 'dark'
                ? 'border-emerald-500/20 bg-gradient-to-r from-[#0d1c16]/80 via-slate-950 to-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.05)]'
                : 'border-emerald-200 bg-emerald-50/20 shadow-sm'
            }`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[40px] pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <span className={`font-mono text-[8px] block uppercase tracking-widest font-black mb-1 ${
                    theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
                  }`}>// RECOMMENDED OUTCOME DECISION</span>
                  <h3 className={`font-display text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-400' : 'text-[#334155]'}`}>
                    Recommended Marketing Action
                  </h3>
                  <p className={`font-display font-extrabold text-base sm:text-lg tracking-tight mt-0.5 ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>
                    {selectedProfileId === 'customer-a-earbuds' && "Notify when pink earbuds arrive"}
                    {selectedProfileId === 'customer-b-fashion' && "Recommend floral V-neck arrivals"}
                    {selectedProfileId === 'customer-c-budget' && "Trigger coupon campaign"}
                  </p>
                </div>
              </div>
              
              <div className={`px-4 py-2 rounded-xl text-right font-mono border ${
                theme === 'dark'
                  ? 'bg-slate-900/80 border-slate-850 text-slate-300'
                  : 'bg-slate-950 border-slate-900 text-[#CBD5E1]'
              }`}>
                <span className="text-slate-400 block text-[7.5px] uppercase tracking-widest font-bold">Active Dispatch Channel</span>
                <span className={`text-[10.5px] font-black uppercase ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-300'}`}>{activeProfile.marketingChannel}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Animated Customer Journey Timeline Segment (Requirement #4) */}
        <div id="journey-track" className={`mb-10 p-6 rounded-2xl border transition-all text-left relative overflow-hidden ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-[#0e1324] to-slate-950 border-slate-900 shadow-xl'
            : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-500/10 mb-6 w-full">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-primary animate-pulse" />
              <div>
                <span className={`font-mono text-[8px] block uppercase font-black tracking-widest leading-none mb-1 ${
                  theme === 'dark' ? 'text-fuchsia-400' : 'text-fuchsia-700'
                }`}>// REAL-TIME STREAM JOURNEY VISUALIZER</span>
                <h4 className={`font-display text-sm font-extrabold uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-[#0F172A]'}`}>
                  Dynamic Customer Journey Track
                </h4>
              </div>
            </div>
            <span className={`font-mono text-[8.5px] border px-2.5 py-1 rounded-full uppercase font-black ${
              theme === 'dark'
                ? 'bg-cyan-primary/10 border-cyan-primary/20 text-cyan-primary'
                : 'bg-cyan-50 border-cyan-200 text-cyan-800'
            }`}>
              Telemetry Tracking Invariant
            </span>
          </div>

          {/* Stepper Pipeline */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 relative">
            {[
              { id: 'search', label: 'Search', desc: 'Queries & Catalogs Filter Matching' },
              { id: 'view', label: 'View Product', desc: 'Dwells, Swatch Hovers & Zooms' },
              { id: 'compare', label: 'Compare Product', desc: 'Alternatives Side-By-Side Rows' },
              { id: 'wishlist', label: 'Wishlist SKU', desc: 'Target items saved with high affinity' },
              { id: 'cart', label: 'Active Cart', desc: 'Sizing added, checkout initiation' },
              { id: 'purchase-exit', label: 'Purchase / Exit', desc: 'Final conversion or abandonment risk' }
            ].map((stage, sIdx) => {
              // Decide highlighting
              const isEarbud = activeProfile.id === 'customer-a-earbuds';
              const isFashion = activeProfile.id === 'customer-b-fashion';
              const isBudget = activeProfile.id === 'customer-c-budget';
              
              let highlight = false;
              let highlightText = '';
              let highlightColor = theme === 'dark'
                ? 'border-purple-600/40 text-purple-400 bg-purple-950/20'
                : 'border-purple-200 text-purple-950 bg-purple-50';

              if (isEarbud) {
                if (stage.id === 'compare') {
                  highlight = true;
                  highlightText = "💡 Compared side-by-side with 8 models!";
                  highlightColor = theme === 'dark'
                    ? 'border-cyan-primary text-cyan-primary bg-cyan-primary/10 glow-cyan-sm'
                    : 'border-cyan-500 text-cyan-950 bg-cyan-50';
                } else if (stage.id === 'wishlist') {
                  highlight = true;
                  highlightText = "🔥 Wishlisted Blossom Pink variant!";
                  highlightColor = theme === 'dark'
                    ? 'border-pink-500 text-pink-400 bg-pink-500/10'
                    : 'border-pink-500 text-pink-900 bg-pink-50';
                } else if (sIdx <= 3) {
                  highlight = true; // completed stages
                }
              }

              if (isFashion) {
                if (stage.id === 'view') {
                  highlight = true;
                  highlightText = "💎 Returned 7 times to review V-Neck details!";
                  highlightColor = theme === 'dark'
                    ? 'border-cyan-primary text-cyan-primary bg-cyan-primary/10 glow-cyan-sm'
                    : 'border-cyan-500 text-cyan-950 bg-cyan-50';
                } else if (stage.id === 'cart') {
                  highlight = true;
                  highlightText = "⚠️ Cart additions: physical sizing hesitation";
                  highlightColor = theme === 'dark'
                    ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                    : 'border-amber-500 text-amber-900 bg-amber-50';
                } else if (stage.id === 'purchase-exit') {
                  highlight = true;
                  highlightText = "🚨 Exit threat due to sizing information mismatch";
                  highlightColor = theme === 'dark'
                    ? 'border-red-500 text-red-500 bg-red-950/20'
                    : 'border-red-500 text-red-900 bg-red-50';
                } else if (sIdx < 5) {
                  highlight = true; // completed stages
                }
              }

              if (isBudget) {
                if (stage.id === 'view') {
                  highlight = true;
                  highlightText = "🎟️ Clicked 18 coupon code tryouts under ₹1000!";
                  highlightColor = theme === 'dark'
                    ? 'border-cyan-primary text-cyan-primary bg-cyan-primary/10 glow-cyan-sm'
                    : 'border-cyan-500 text-cyan-950 bg-cyan-50';
                } else if (stage.id === 'wishlist') {
                  highlight = true;
                  highlightText = "🏷️ Saved 5 budget alternative models!";
                  highlightColor = theme === 'dark'
                    ? 'border-pink-500 text-pink-400 bg-pink-500/10'
                    : 'border-pink-500 text-pink-900 bg-pink-50';
                } else if (stage.id === 'cart') {
                  highlight = true;
                  highlightText = "⚠️ Cart additions: discount validation block";
                  highlightColor = theme === 'dark'
                    ? 'border-amber-500 text-amber-450 bg-amber-500/10'
                    : 'border-amber-500 text-amber-900 bg-amber-50';
                } else if (sIdx < 5) {
                  highlight = true; // completed stages
                }
              }

              return (
                <div key={stage.id} className={`p-3.5 rounded-xl border transition-all duration-500 relative flex flex-col justify-between text-left h-28 ${
                  highlight 
                    ? highlightColor
                    : theme === 'dark' ? 'border-slate-850 bg-slate-900/20 text-slate-500' : 'border-slate-150 bg-slate-50 text-slate-600'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-mono text-[9px] font-bold ${
                      highlight
                        ? (theme === 'dark' ? 'text-white' : 'text-slate-950')
                        : (theme === 'dark' ? 'text-slate-400' : 'text-[#334155]')
                    }`}>0{sIdx+1}. {stage.label}</span>
                    <div className={`w-2 h-2 rounded-full ${highlight ? 'bg-cyan-primary animate-pulse' : 'bg-slate-700'}`} />
                  </div>
                  <p className={`font-sans text-[10px] leading-tight mb-2 mb-2 ${
                    highlight 
                      ? (theme === 'dark' ? 'text-slate-200' : 'text-[#1E293B]') 
                      : (theme === 'dark' ? 'text-slate-550' : 'text-[#475569]')
                  }`}>{stage.desc}</p>
                  
                  {highlightText ? (
                    <span className="text-[8.5px] leading-tight font-extrabold uppercase font-mono tracking-wide text-white block bg-slate-950 p-1.5 rounded border border-slate-850 truncate" title={highlightText}>
                      {highlightText}
                    </span>
                  ) : (
                    <span className={`font-mono text-[8.5px] block ${theme === 'dark' ? 'text-slate-600' : 'text-[#475569]'}`}>Inert baseline stage</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. DOUBLE SECTION: TELEMETRY BENTO & TIMELINE/REASONING FEED */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT PANEL: The Six Essential Customer Intelligence Cards (Col-span 7) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <div className={`p-6 rounded-2xl border transition-all duration-300 relative text-left ${
              theme === 'dark'
                ? 'bg-slate-950/70 border-slate-900 shadow-2xl'
                : 'bg-white border-slate-200 shadow-xl'
            } ${analysisPulse ? 'ring-2 ring-purple-primary/50 bg-purple-primary/[2%]' : ''}`}>
              
              {aiSequenceActive && (
                <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md z-40 flex flex-col items-center justify-center p-6 rounded-2xl border border-purple-primary/20">
                  <div className="relative w-16 h-16 mb-4">
                    {/* Outer pulsing ring */}
                    <div className="absolute inset-0 rounded-full border border-purple-primary/30 animate-pulse" />
                    {/* Middle rotating dashed border */}
                    <div className="absolute inset-2 rounded-full border border-dashed border-cyan-primary animate-spin" style={{ animationDuration: '4s' }} />
                    {/* Center glowing logo */}
                    <div className="absolute inset-4 rounded-full bg-slate-900 border border-slate-850 flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.4)]">
                      <Bot className="w-5 h-5 text-purple-primary animate-bounce" />
                    </div>
                  </div>
                  
                  <div className="text-center max-w-sm space-y-2">
                    <h4 className="font-display font-black text-[9px] text-cyan-primary uppercase tracking-widest animate-pulse leading-none">
                      IntentLens Neural Core
                    </h4>
                    <p className="font-mono text-[10px] text-white bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-850 shadow-inner">
                      {aiSequenceText}
                    </p>
                    
                    {/* Progressive Step Indicators */}
                    <div className="flex gap-1 justify-center pt-1">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <div
                          key={s}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            s <= aiSequenceStep 
                              ? 'w-6 bg-cyan-primary shadow-[0_0_8px_rgba(6,182,212,0.8)]' 
                              : 'w-2 bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-500/10 mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-primary animate-pulse" />
                  <span className="font-mono text-xs text-slate-400 font-extrabold uppercase tracking-widest">
                    Customer Intelligence Dashboard
                  </span>
                </div>
                <div className="font-mono text-[8px] text-cyan-primary bg-cyan-primary/10 border border-cyan-primary/20 px-2 py-0.5 rounded-full uppercase font-extrabold">
                  {isAnalyzing ? 'Ingesting telemetry...' : 'Stream Active'}
                </div>
              </div>

              {/* Behavior statistics ribbon matching exact user guidelines (Requirement #2) */}
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2.5 mb-6">
                <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-900 text-left relative overflow-hidden">
                  <span className="font-mono text-[7px] text-slate-500 block uppercase font-bold">Views</span>
                  <div className="flex items-center gap-1">
                    <strong className="text-white text-xs block mt-0.5 font-bold font-mono">
                      {activeProfile.totalViews} models
                    </strong>
                    {renderDelta(activeProfile.totalViews, prevStats?.totalViews)}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-900 text-left relative overflow-hidden">
                  <span className="font-mono text-[7px] text-slate-500 block uppercase font-bold">
                    {activeProfile.id === 'customer-c-budget' ? 'Coupon Clicks' : 'Compared'}
                  </span>
                  <div className="flex items-center gap-1">
                    <strong className="text-white text-xs block mt-0.5 font-bold font-mono">
                      {activeProfile.id === 'customer-c-budget' 
                        ? `${activeProfile.couponClicksCount || 18} clicks` 
                        : `${activeProfile.comparedProductsCount} products`}
                    </strong>
                    {activeProfile.id === 'customer-c-budget' ? (
                      renderDelta(activeProfile.couponClicksCount || 18, prevStats?.couponClicksCount)
                    ) : (
                      renderDelta(activeProfile.comparedProductsCount, prevStats?.comparedProductsCount)
                    )}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-900 text-left relative overflow-hidden">
                  <span className="font-mono text-[7px] text-slate-500 block uppercase font-bold">Wishlisted</span>
                  <div className="flex items-center gap-1">
                    <strong className="text-white text-xs block mt-0.5 font-bold font-mono">
                      {activeProfile.wishlistedItemsCount} item{activeProfile.wishlistedItemsCount > 1 ? 's' : ''}
                    </strong>
                    {renderDelta(activeProfile.wishlistedItemsCount, prevStats?.wishlistedItemsCount)}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-900 text-left relative overflow-hidden">
                  <span className="font-mono text-[7px] text-slate-500 block uppercase font-bold">Revisited SKU</span>
                  <div className="flex items-center gap-1">
                    <strong className="text-cyan-primary text-xs block mt-0.5 font-bold font-mono">
                      {activeProfile.revisitedCount} times
                    </strong>
                    {renderDelta(activeProfile.revisitedCount, prevStats?.revisitedCount)}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-900 text-left relative overflow-hidden">
                  <span className="font-mono text-[7px] text-slate-500 block uppercase font-bold">Added To Cart</span>
                  <div className="flex items-center gap-1">
                    <strong className="text-purple-400 text-xs block mt-0.5 font-bold font-mono">
                      {activeProfile.addedToCartCount} item{activeProfile.addedToCartCount > 1 ? 's' : ''}
                    </strong>
                    {renderDelta(activeProfile.addedToCartCount, prevStats?.addedToCartCount)}
                  </div>
                </div>
              </div>

              {/* 1. HERO GAUGE SECTION */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                
                {/* HERO INTENT GAUGE WITH CONFIDENCE INDICATOR (Requirement #2, #5) */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center text-left relative overflow-hidden group">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-cyan-primary uppercase tracking-widest font-black block">Intent Score (Dynamic)</span>
                    <h4 className="font-display font-black text-white text-2xl flex items-baseline gap-1">
                      {animatedIntentScore}%
                      {renderDelta(activeProfile.intentScore, prevStats?.intentScore)}
                    </h4>
                    <p className="font-sans text-[10px] text-slate-400 leading-snug">Likelihood of conversion calculated in real-time.</p>
                  </div>
                  
                  {/* Gauge */}
                  <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="24" className="text-slate-800" strokeWidth="3.5" stroke="currentColor" fill="transparent" />
                      <circle cx="32" cy="32" r="24" className="text-cyan-primary transition-all duration-700 ease-out" strokeWidth="3.5" strokeDasharray={2 * Math.PI * 24} strokeDashoffset={2 * Math.PI * 24 - (animatedIntentScore / 100) * (2 * Math.PI * 24)} strokeLinecap="round" stroke="currentColor" fill="transparent" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-mono text-[10px] text-cyan-primary font-bold">{animatedIntentScore}%</span>
                    </div>
                  </div>
                </div>

                {/* PURCHASE READINESS & CONFIDENCE LEVEL */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between text-left">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[9px] text-purple-400 uppercase tracking-widest font-black">Purchase Readiness</span>
                    <span className={`font-mono text-[8px] px-2 py-0.5 border rounded-full font-bold ${readinessTone}`}>
                      {readinessTier.split(' ')[0]}
                    </span>
                  </div>
                  <div className="space-y-1.5 mt-2">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 items-center">
                      <span>Conversion Tier:</span>
                      <strong className="text-white text-xs">{readinessTier}</strong>
                    </div>
                    {/* Linear Step indicators */}
                    <div className="grid grid-cols-4 gap-1 h-1.5 bg-slate-950 rounded-full overflow-hidden animate-pulse">
                      <div className={`h-full rounded-l-full transition-all duration-700 ${animatedIntentScore >= 20 ? 'bg-indigo-500' : 'bg-transparent'}`} />
                      <div className={`h-full transition-all duration-700 ${animatedIntentScore >= 50 ? 'bg-purple-primary' : 'bg-transparent'}`} />
                      <div className={`h-full transition-all duration-700 ${animatedIntentScore >= 75 ? 'bg-pink-500' : 'bg-transparent'}`} />
                      <div className={`h-full rounded-r-full transition-all duration-700 ${animatedIntentScore >= 90 ? 'bg-cyan-primary' : 'bg-transparent'}`} />
                    </div>
                  </div>
                </div>

                {/* 3. VISUAL DATA SOURCE PANEL / BEHAVIORAL SIGNALS (Requirement #5) */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between text-left col-span-1 md:col-span-2 lg:col-span-1">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono text-[9px] text-cyan-primary uppercase tracking-widest font-black">Behavioral Signals Used</span>
                      <span className="font-mono text-[8px] bg-cyan-primary/10 border border-cyan-primary/20 text-cyan-400 px-2.5 py-0.5 rounded-full uppercase font-black animate-pulse">
                        LIVE POOL
                      </span>
                    </div>
                    <ul className="space-y-1.5 mt-2.5 text-[10.5px] text-slate-350 font-sans">
                      <li className="flex items-center justify-between border-b border-slate-800 pb-1">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          <span>Product Views:</span>
                        </span>
                        <strong className="text-white font-mono">{activeProfile.totalViews}</strong>
                      </li>
                      <li className="flex items-center justify-between border-b border-slate-800 pb-1">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-primary" />
                          <span>Search Queries:</span>
                        </span>
                        <strong className="text-white font-mono">
                          {activeProfile.id === 'customer-a-earbuds' ? '3' : activeProfile.id === 'customer-b-fashion' ? '28' : '11'}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between border-b border-slate-800 pb-1">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-primary" />
                          <span>Compare Actions:</span>
                        </span>
                        <strong className="text-white font-mono">
                          {activeProfile.id === 'customer-c-budget' ? (activeProfile.couponClicksCount || 18) : activeProfile.comparedProductsCount}
                        </strong>
                      </li>
                      <li className="flex items-center justify-between pb-0.5">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                          <span>Matched Attribute:</span>
                        </span>
                        <strong className="text-fuchsia-400 font-mono font-bold uppercase text-[9px]">
                          {activeProfile.id === 'customer-a-earbuds' ? 'Pink Color' : activeProfile.id === 'customer-b-fashion' ? 'Floral, V-Neck' : 'Budget (Under ₹1000)'}
                        </strong>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Requirement #3: Beautiful Expandable Glowing AI Insight Cards */}
              <div className="space-y-3">
                {[
                  {
                    id: 'hidden-preferences',
                    title: 'Hidden Preferences',
                    subtitle: 'Category Affinity & Color preference analysis',
                    glowClass: 'shadow-[0_0_15px_rgba(244,63,94,0.25)] border-pink-550/40 ring-1 ring-pink-500/40',
                    getDetails: (p: CustomerProfile) => (
                      <div className="space-y-2 pt-2 border-t border-slate-850 mt-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Preferred Swatch Dwells:</span>
                          <strong className="text-pink-400">{p.preferredColor}</strong>
                        </div>
                        {p.preferredStyle && (
                          <div className="flex justify-between">
                            <span className="text-slate-400">Interpreted Style Class:</span>
                            <strong className="text-white">{p.preferredStyle}</strong>
                          </div>
                        )}
                        <p className="text-[11px] text-slate-400 leading-normal italic bg-slate-950 p-2 rounded border border-slate-900">
                          {p.reasoningDetails[1] || p.reasoningSummary}
                        </p>
                      </div>
                    )
                  },
                  {
                    id: 'budget-affinity',
                    title: 'Budget Affinity',
                    subtitle: 'Transaction threshold matching score',
                    glowClass: 'shadow-[0_0_15px_rgba(168,85,247,0.25)] border-purple-550/40 ring-1 ring-purple-500/40',
                    getDetails: (p: CustomerProfile) => (
                      <div className="space-y-2 pt-2 border-t border-slate-850 mt-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Catalog Pricing Target:</span>
                          <strong className="text-purple-400 font-mono">{p.budgetRange}</strong>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-slate-400">
                            <span>Threshold Margin Score:</span>
                            <span>{p.budgetScore}/100</span>
                          </div>
                          <div className="h-1 bg-slate-950 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-purple-primary to-pink-500" style={{ width: `${p.budgetScore}%` }} />
                          </div>
                        </div>
                      </div>
                    )
                  },
                  {
                    id: 'brand-affinity',
                    title: 'Brand Affinity',
                    subtitle: 'Multi-brand catalog alignment matching',
                    glowClass: 'shadow-[0_0_15px_rgba(6,182,212,0.25)] border-cyan-550/40 ring-1 ring-cyan-500/40',
                    getDetails: (p: CustomerProfile) => (
                      <div className="space-y-2 pt-2 border-t border-slate-850 mt-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Cognitive Brand Indexing:</span>
                          <strong className="text-cyan-400">{p.brandAffinity}</strong>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-slate-400">
                            <span>Syllogism Align:</span>
                            <span>{p.affinityScore}/100</span>
                          </div>
                          <div className="h-1 bg-slate-950 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-primary" style={{ width: `${p.affinityScore}%` }} />
                          </div>
                        </div>
                      </div>
                    )
                  },
                  {
                    id: 'purchase-barriers',
                    title: 'Purchase Barriers',
                    subtitle: 'Critical transaction checkout roadblocks',
                    glowClass: 'shadow-[0_0_15px_rgba(239,68,68,0.25)] border-rose-550/40 ring-1 ring-rose-500/40',
                    getDetails: (p: CustomerProfile) => (
                      <div className="space-y-2 pt-2 border-t border-slate-850 mt-2 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Barrier Constraint:</span>
                          <span className="bg-red-500/10 text-rose-400 px-2 py-0.2 rounded text-[10px] uppercase font-mono font-bold">
                            {p.barrierSeverity} severity
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-350 leading-relaxed bg-red-500/5 p-2 rounded border border-red-500/10 italic">
                          &quot;{p.purchaseBarrier}&quot;
                        </p>
                      </div>
                    )
                  },
                  {
                    id: 'next-best-action',
                    title: 'Next Best Action',
                    subtitle: 'Automated target action recommendations override',
                    glowClass: 'shadow-[0_0_15px_rgba(16,185,129,0.25)] border-emerald-555/40 ring-1 ring-emerald-500/40',
                    getDetails: (p: CustomerProfile) => (
                      <div className="space-y-2.5 pt-2 border-t border-slate-850 mt-2 text-xs">
                        <p className="text-xs text-slate-300 leading-normal">
                          {p.aiRecommendation}
                        </p>
                        <div className="p-2 rounded bg-slate-950 border border-slate-900 font-mono text-emerald-400 text-[10px] truncate">
                          <span className="text-purple-400 font-black">&gt;&gt;</span> {p.suggestedAction}
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
                          <span>Dispatch Channel:</span>
                          <span className="text-cyan-primary font-bold">{p.marketingChannel}</span>
                        </div>
                      </div>
                    )
                  }
                ].map((card) => {
                  const isSelected = selectedInsightCard === card.id;
                  return (
                    <div
                      key={card.id}
                      onClick={() => setSelectedInsightCard(card.id)}
                      className={`p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer relative overflow-hidden ${
                        isSelected 
                          ? `bg-slate-900/90 border-slate-700 ${card.glowClass} scale-[1.01]` 
                          : theme === 'dark' 
                            ? 'bg-slate-950/40 border-slate-900 text-slate-400 hover:bg-slate-900/40' 
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2.5">
                          <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-purple-500/25 text-purple-400 font-bold' : 'bg-slate-900 border border-slate-800'}`}>
                            <Activity className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <h5 className={`font-display text-xs font-black uppercase tracking-wider ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                              {card.title}
                            </h5>
                            <span className="text-[10px] opacity-70 block">{card.subtitle}</span>
                          </div>
                        </div>
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'rotate-90 text-cyan-primary' : 'text-slate-500'}`} />
                      </div>
                      
                      {/* Expanded Section */}
                      {isSelected && (
                        <div className="mt-2 text-slate-300">
                          {card.getDetails(activeProfile)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>

            {/* AI Custom Marketing Override Dispatcher Area (Requirement #6) */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 relative text-left overflow-hidden ${
              theme === 'dark'
                ? 'bg-gradient-to-tr from-[#121626] via-[#0B0F1A] to-slate-950 border-purple-900/40 shadow-2xl'
                : 'bg-white border-slate-200 shadow-xl'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-primary/5 blur-[40px] pointer-events-none" />

              <div className="flex items-center justify-between pb-3.5 border-b border-purple-500/10 mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Sparkles className="w-4 h-4 animate-bounce" />
                  </div>
                  <div>
                    <span className="font-mono text-[8px] text-emerald-400 block uppercase tracking-widest leading-none mb-1">// CAMPAIGN SIMULATION LAB</span>
                    <h5 className="font-display font-bold text-xs text-white uppercase tracking-wider">
                      Premium AI Marketing Recommendation
                    </h5>
                  </div>
                </div>
                <span className="font-mono text-[8px] text-fuchsia-300 border border-fuchsia-800/60 bg-fuchsia-950/50 px-2 py-0.5 rounded-full font-bold">
                  OVERRIDE PAYLOADS
                </span>
              </div>

              {/* Grid of 4 selectable actions requested */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {[
                  { id: 'notification', label: 'Send personalized notification', desc: 'Direct WhatsApp/SMS stock alert', overrideCode: 'PUSH_COLORWAY_DISCOUNT' },
                  { id: 'pricedrop', label: 'Offer price drop alert', desc: 'Auto ₹500 discount pricing coupon', overrideCode: 'COUPON_MATCH_ACTIVE' },
                  { id: 'matching', label: 'Recommend matching products', desc: 'Dynamic accessory listings', overrideCode: 'COMPLEMENT_BUNDLER_DISPATCH' },
                  { id: 'campaign', label: 'Trigger targeted campaign', desc: 'Email VIP styles guide sequence', overrideCode: 'VIP_MOTIFS_ENGAGEMENT' }
                ].map((act) => {
                  const isCur = activeRecommendation === act.id;
                  return (
                    <button
                      key={act.id}
                      onClick={() => {
                        setActiveRecommendation(act.id);
                        triggerToast(`Simulation payload template set to: ${act.overrideCode}`);
                      }}
                      className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all outline-none ${
                        isCur 
                          ? 'border-emerald-500 bg-emerald-500/5 text-emerald-400 scale-[1.01] shadow-md' 
                          : 'border-slate-850 bg-slate-950/40 text-slate-550 hover:bg-slate-900 hover:text-slate-200'
                      }`}
                    >
                      <strong className="block text-[10.5px] font-sans leading-none mb-1 text-white">{act.label}</strong>
                      <span className="font-mono text-[8px] block opacity-60 mt-1">Payload: {act.overrideCode}</span>
                    </button>
                  );
                })}
              </div>

              {/* Action dispatch console log */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 text-xs text-emerald-400 font-mono mb-4 flex justify-between items-center">
                <span className="truncate text-[10.5px]">Override Executing: &gt;&gt; {activeProfile.suggestedAction}</span>
                <span className="text-[10px] text-purple-400 border border-purple-500/20 px-1.5 py-0.2 rounded font-extrabold animate-pulse">
                  {overrideDispatched ? "PAST_BLAST_SENT" : "READY_TO_BLAST"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-cyan-primary" />
                  <span>Target Channel: <strong className="text-cyan-primary font-extrabold">{activeProfile.marketingChannel}</strong></span>
                </div>

                <button
                  onClick={handleDispatchOverride}
                  disabled={overrideDispatched}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-display font-extrabold uppercase cursor-pointer flex items-center justify-center gap-2 transition-all outline-none border ${
                    overrideDispatched
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400 shadow-none cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-cyan-primary hover:scale-[1.02] text-slate-950 font-black border-transparent glow-indigo'
                  }`}
                >
                  {overrideDispatched ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Override Dispatched Successfully
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Blast Marketing Override
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: Live Behavior Micro-injector, Ingestion feeds, and AI Reasoning Panel (Col-span 5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Live behavioral signal injector */}
            <div className={`p-5 rounded-2xl border transition-all duration-300 text-left ${
              theme === 'dark'
                ? 'bg-slate-950/70 border-slate-900 shadow-xl'
                : 'bg-white border-slate-200 shadow-xl'
            }`}>
              
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-500/10 mb-4">
                <div className="flex items-center gap-2">
                  <MousePointer className="w-4 h-4 text-cyan-primary animate-pulse" />
                  <span className="font-mono text-xs text-slate-300 uppercase font-black tracking-wider">
                    Micro-Behavior Stream Injector
                  </span>
                </div>
                <button
                  onClick={handleResetSimulation}
                  title="Reset profile data"
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-705 text-slate-400 hover:text-white cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="font-sans text-xs text-slate-400 mb-4 leading-relaxed font-normal">
                Choose a behavioral event to inject into <strong>{activeProfile.name.split(':')[0]}</strong>&apos;s active livestream. Observe the real-time Intent Score shifts.
              </p>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { key: 'Color Hover', label: `Swatch Hover`, info: `Zoom ${activeProfile.preferredColor}` },
                    { key: 'Specs Copy', label: 'Copy Specs', info: 'Saves dimensions data' },
                    { key: 'Sizing Hesitation', label: 'Size Chart Hover', info: 'Dwell on fitting guide' },
                    { key: 'Alternative Check', label: 'Tab Out Check', info: 'Compares elsewhere' }
                  ].map((actObj) => (
                    <button
                      key={actObj.key}
                      onClick={() => setSimulatedAction(actObj.key)}
                      className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all outline-none ${
                        simulatedAction === actObj.key
                          ? 'border-purple-primary/50 bg-purple-primary/10 text-purple-300'
                          : 'border-slate-850 bg-slate-950/40 text-slate-500 hover:bg-slate-900 hover:text-slate-300'
                      }`}
                    >
                      <strong className="block text-[11px] font-sans leading-none mb-1">{actObj.label}</strong>
                      <span className="font-mono text-[8px] opacity-60 block leading-tight">{actObj.info}</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSimulateSignal}
                  className="w-full py-2.5 rounded-xl bg-purple-primary hover:bg-purple-600 text-slate-950 font-display font-black text-xs uppercase tracking-wider cursor-pointer border border-transparent glow-indigo transition-all flex items-center justify-center gap-2"
                >
                  <Activity className="w-4 h-4 animate-pulse text-cyan-primary" />
                  Inject Behavior Stream Event
                </button>
              </div>

              {customSignalLog.length > 0 && (
                <div className="mt-4 p-3 bg-slate-950 border border-slate-900 rounded-xl font-mono text-[9px] text-emerald-400 space-y-1 h-20 overflow-y-auto custom-scrollbar">
                  <span className="text-[7.5px] text-slate-550 block font-bold tracking-widest">// LOCAL INGEST TERMINAL TRACE</span>
                  {customSignalLog.map((log, lIdx) => (
                    <div key={lIdx} className="truncate">
                      <span>&gt; {log}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Timelines and AI Reasoning Switchable Display */}
            <div className={`p-6 rounded-2xl border flex-1 transition-all duration-300 flex flex-col justify-between ${
              theme === 'dark'
                ? 'bg-slate-950/70 border-slate-900 shadow-2xl'
                : 'bg-white border-slate-100 shadow-xl'
            }`}>
              
              {/* Tabs */}
              <div className="flex border-b border-slate-500/10 mb-4 relative pb-px">
                <button
                  onClick={() => setActiveTab('timeline')}
                  className={`flex-1 pb-3 text-center font-display text-xs font-bold uppercase cursor-pointer relative transition-all outline-none ${
                    activeTab === 'timeline'
                      ? 'text-cyan-primary font-black'
                      : 'text-slate-500 hover:text-slate-400'
                  }`}
                >
                  Chronological Log ({activeProfile.timeline.length})
                  {activeTab === 'timeline' && <div className="absolute bottom-0 inset-x-0 h-0.5 bg-cyan-primary shadow-[0_0_8px_rgba(6,182,212,0.8)]" />}
                </button>
                <button
                  onClick={() => setActiveTab('reasoning')}
                  className={`flex-1 pb-3 text-center font-display text-xs font-bold uppercase cursor-pointer relative transition-all outline-none ${
                    activeTab === 'reasoning'
                      ? 'text-purple-primary font-black'
                      : 'text-slate-500 hover:text-slate-400'
                  }`}
                >
                  AI Reasoning Panel
                  {activeTab === 'reasoning' && <div className="absolute bottom-0 inset-x-0 h-0.5 bg-purple-primary shadow-[0_0_8px_rgba(124,58,237,0.8)]" />}
                </button>
              </div>

              {/* Tab 1 Display: Chronological Event Stepper */}
              {activeTab === 'timeline' && (
                <div className="space-y-3.5 text-left flex-1 flex flex-col justify-between h-auto">
                  <div className="relative border-l-2 border-slate-850 space-y-3 pl-4">
                    <AnimatePresence initial={false}>
                      {activeProfile.timeline.slice(0, 3).map((event, eventIdx) => {
                        const isActive = activeTimelineIndex === eventIdx;
                        return (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.15 }}
                            key={event.action + '-' + eventIdx}
                            onClick={() => setActiveTimelineIndex(eventIdx)}
                            className={`relative p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                              isActive 
                                ? 'border-cyan-primary/[40%] bg-cyan-primary/5 glow-cyan-sm' 
                                : 'border-slate-900 bg-slate-950/20 hover:bg-slate-900/40'
                            }`}
                          >
                            <div className={`absolute -left-[22px] top-4.5 w-1.5 h-1.5 rounded-full ${
                              isActive ? 'bg-cyan-primary ring-4 ring-cyan-500/20' : 'bg-slate-800'
                            }`} />

                            <div className="flex items-center justify-between mb-1 text-[9px] font-mono">
                              <span className="font-bold text-slate-500 bg-slate-950/60 border border-slate-900 px-1.5 py-0.2 rounded inline-flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5" />
                                {event.time}
                              </span>
                              <span className="text-purple-400 font-extrabold uppercase tracking-wide text-[8.5px]">
                                {event.platform}
                              </span>
                            </div>

                            <h4 className={`font-display text-[11px] font-extrabold leading-normal mb-1 truncate ${
                              theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                            }`}>
                              {event.action}
                            </h4>

                            {isActive && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="space-y-1.5 mt-2 pt-2 border-t border-dashed border-slate-850"
                              >
                                <div>
                                  <span className="font-mono text-[7.5px] text-cyan-primary font-bold uppercase tracking-wider block mb-0.5">Mindset Inference</span>
                                  <p className="font-sans text-[11px] leading-relaxed text-slate-350">
                                    {event.intentInference}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  <div className="pt-3 border-t border-slate-500/10 flex items-center justify-between font-mono text-[9px] text-slate-500 select-none">
                    <span>*Click logs to read raw coordinates data.</span>
                    <span className="text-cyan-primary uppercase tracking-wider font-extrabold">Active Ingestion</span>
                  </div>
                </div>
              )}

              {/* Tab 2 Display: Required "AI Reasoning Panel" */}
              {activeTab === 'reasoning' && (
                <div className="space-y-4 text-left flex-1 flex flex-col justify-between">
                  <div className="space-y-3.5">
                    
                    {/* Key Signature reasoning item specified by user query */}
                    <div className="p-3.5 rounded-xl bg-purple-500/5 border border-purple-primary/20 text-purple-300">
                      <span className="font-mono text-[8px] text-purple-400 block uppercase font-bold tracking-widest leading-none mb-1.5">// CORE SENTIMENT MATCHING SENTENCE</span>
                      <p className="font-sans text-xs font-bold leading-relaxed">
                        &quot;{activeProfile.reasoningSummary}&quot;
                      </p>
                      <div className="flex items-center gap-1.5 mt-2 text-[9px] font-mono text-slate-400">
                        <span>Confidence Level:</span>
                        <strong className="text-cyan-primary font-extrabold text-[10px]">{activeProfile.confidenceScore}%</strong>
                      </div>
                    </div>

                    {/* Step by step bullet calculations */}
                    <div className="space-y-2">
                      <span className="font-mono text-[8.5px] text-slate-550 uppercase tracking-wider font-bold block">// Telemetry Evaluation Proofs</span>
                      <ul className="space-y-2">
                        {activeProfile.reasoningDetails.map((detail, idx) => (
                          <li key={idx} className="text-xs text-slate-400 font-sans flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-slate-900 border border-slate-800 text-[9px] font-mono font-bold flex items-center justify-center text-cyan-primary flex-shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  <div className="pt-3 border-t border-slate-500/10 flex items-center justify-between font-mono text-[9.5px] text-slate-500">
                    <span>Model: Gemini Flash v3.5</span>
                    <span className="text-purple-400 font-extrabold uppercase">Deduction Verified</span>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

        {/* 4. METRIC LEGEND FOR HIGHER FIDELITY PRESENTATION COMPOSURE */}
        <div id="business-impact-sec" className="mt-8 p-4 bg-slate-950/40 rounded-xl border border-slate-900 flex flex-wrap gap-4 items-center justify-around text-center select-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-primary animate-pulse" />
            <span className="font-mono text-[10px] text-slate-400">Conversion Rate Boost: +{conversionMultiplier}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-primary animate-pulse" />
            <span className="font-mono text-[10px] text-slate-400">Cart Abandonment Reduced: -{cartAbandonmentReduction}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse" />
            <span className="font-mono text-[10px] text-slate-400">Target Session Engagement: +{engagementRateBoost}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] text-slate-400">Enterprise ROI Gained: +{roiPercentageIncrease}x</span>
          </div>
        </div>

        {/* Requirement #5: Before vs After Interactive Comparison Section */}
        <div id="before-after-sec" className={`mt-12 p-6 rounded-2xl border transition-all text-left relative overflow-hidden ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-[#0c1226] to-slate-950 border-slate-900 shadow-xl'
            : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-primary/5 blur-[40px] pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-500/10 mb-6 gap-4">
            <div>
              <span className="font-mono text-[8px] text-cyan-primary block uppercase font-black tracking-widest leading-none mb-1">// DUAL-VARIANT EFFICACY BENCHMARK</span>
              <h4 className={`font-display text-sm font-extrabold uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-slate-950'}`}>
                Before vs After IntentLens Optimization
              </h4>
            </div>
            
            {/* Interactive Toggle Switch */}
            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 self-start md:self-auto select-none">
              <button
                onClick={() => {
                  setBeforeAfterMode('before');
                  triggerToast("Viewing Legacy Static Retargeting...");
                }}
                className={`px-3 py-1.5 rounded-md text-[10.5px] font-display font-black uppercase transition-all cursor-pointer ${
                  beforeAfterMode === 'before'
                    ? 'bg-red-500/10 text-red-x color-red-400 border border-red-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                🔴 Legacy Campaigns
              </button>
              <button
                onClick={() => {
                  setBeforeAfterMode('after');
                  triggerToast("Viewing Intelligent IntentLens Real-Time Campaigns...");
                }}
                className={`px-3 py-1.5 rounded-md text-[10.5px] font-display font-black uppercase transition-all cursor-pointer ${
                  beforeAfterMode === 'after'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                🟢 IntentLens Optimized
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Left Box: Behavioral Strategy */}
            <div className="p-4.5 rounded-xl bg-slate-950/40 border border-slate-900 flex flex-col justify-between text-left space-y-4">
              <div className="space-y-2">
                <span className="font-mono text-[8.5px] text-slate-500 block uppercase font-bold tracking-wider">// CAMPAIGN EXPLAINER</span>
                <h5 className="font-display font-bold text-xs uppercase tracking-wide text-white">
                  {beforeAfterMode === 'before' ? 'Generic Post-Session Pixel Targeting' : 'Dynamic Real-Time Swatch-Dwell Triggers'}
                </h5>
                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  {beforeAfterMode === 'before' 
                    ? "Legacy platforms wait for the user to leave the page, then blast generic catalog discount codes across cold emails. This results in standard unsubscribes with critically depressed checkout yields."
                    : "IntentLens targets the exact high-fidelity foci triggers on product options. For example, triggering coupon allocations for Pink variants, matching colorways and physical metrics the moment sizing barriers settle."
                  }
                </p>
              </div>

              {/* Stat bullet */}
              <div className={`p-3 rounded-lg border text-xs font-mono mb-2 flex items-center justify-between ${
                beforeAfterMode === 'before' ? 'bg-red-950/20 border-red-900/30 text-red-400' : 'bg-emerald-950/20 border-emerald-950/30 text-emerald-400'
              }`}>
                <span>Average campaign delivery delay:</span>
                <strong>{beforeAfterMode === 'before' ? "24 - 48 Hours" : "< 15 Milliseconds!"}</strong>
              </div>
            </div>

            {/* Right Box: Metrics outcomes */}
            <div className="p-4.5 rounded-xl bg-slate-950/40 border border-slate-900 flex flex-col justify-between text-left relative overflow-hidden">
              <span className="font-mono text-[8.5px] text-slate-550 block uppercase font-bold tracking-wider mb-2">// OUTCOME ANALYSIS METRICS</span>
              
              <div className="space-y-4 my-2 flex-grow flex flex-col justify-center">
                {/* Metric 1 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-sans text-slate-400">
                    <span>Campaign Click-Through Yields:</span>
                    <strong className={beforeAfterMode === 'before' ? 'text-red-400' : 'text-emerald-400'}>
                      {beforeAfterMode === 'before' ? '1.8%' : '24.6%'}
                    </strong>
                  </div>
                  <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${beforeAfterMode === 'before' ? 'bg-red-500' : 'bg-gradient-to-r from-emerald-500 to-cyan-primary'}`} 
                      style={{ width: beforeAfterMode === 'before' ? '12%' : '88%' }} 
                    />
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-sans text-slate-400">
                    <span>Average Return on Ad Spend (ROAS):</span>
                    <strong className={beforeAfterMode === 'before' ? 'text-red-400' : 'text-emerald-400'}>
                      {beforeAfterMode === 'before' ? '1.4x' : '6.8x'}
                    </strong>
                  </div>
                  <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${beforeAfterMode === 'before' ? 'bg-red-500' : 'bg-gradient-to-r from-emerald-500 to-cyan-primary'}`} 
                      style={{ width: beforeAfterMode === 'before' ? '20%' : '90%' }} 
                    />
                  </div>
                </div>
              </div>

              <p className="font-sans text-[10px] text-teal-400 font-extrabold italic bg-teal-950/15 p-2 rounded border border-teal-900/20 mt-2">
                {beforeAfterMode === 'before' 
                  ? "❌ Results represent static legacy pipelines without real-time signal stream optimization." 
                  : "✅ Realized by dispatching immediate custom swatch payloads."
                }
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Floating Presentation Companion HUD (Requirement #7) */}
      {demoActive && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/95 text-white p-4.5 rounded-2xl border border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.3)] z-50 flex items-center justify-between gap-5 backdrop-blur-md max-w-lg w-full">
          <div className="flex-shrink-0 p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Bot className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-grow text-left space-y-0.5">
            <span className="font-mono text-[8px] text-emerald-400 block uppercase font-black tracking-widest leading-none mb-1">// INTENTLENS AI COGNITIVE WALKTHROUGH</span>
            <h5 className="font-display text-xs font-black text-white uppercase tracking-wider">
              Step {demoStep} of 5: {
                demoStep === 1 ? "Customer Behavior Collection" : 
                demoStep === 2 ? "Intent Detection Engine" :
                demoStep === 3 ? "Hidden Preference Discovery" :
                demoStep === 4 ? "Purchase Barrier Identification" :
                "Marketing Intelligence Generation"
              }
            </h5>
            <p className="font-sans text-[10px] text-slate-300 leading-tight">
              {
                demoStep === 1 ? "Tracks precise digital exhaust footprint (swatches hovered, catalog dwell coordinates) from live event logs dynamically." :
                demoStep === 2 ? "Evaluates probability patterns and updates the live conversion scores (92% for Earbuds, 95% for Dress) dynamically." :
                demoStep === 3 ? "Decrypts deep product affinity trends like Blossom Pink colors or apparel stylistic patterns before checkouts." :
                demoStep === 4 ? "Diagnoses transaction-killing hesitation points like sizing uncertainty, refund queries, or cart anxiety." :
                "Deploys optimal discount payloads and matching alerts to push customer click-through values to their exact peak."
              }
            </p>
          </div>
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            <button 
              onClick={handleNextDemoStep}
              className="px-3.5 py-2 text-[10.5px] font-display font-black uppercase text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-primary cursor-pointer rounded-lg hover:scale-105 active:scale-95 transition-all text-center leading-none"
            >
              {demoStep === 5 ? "Finish Walkthrough" : "Next Step →"}
            </button>
            <button 
              onClick={handleExitDemo}
              className="text-[9.5px] font-mono text-slate-400 hover:text-white uppercase transition-colors text-center"
            >
              Exit Guide
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
