import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import CustomCursor from "./components/CustomCursor";
import Landscape from "./components/Landscape";
import MissionScroll from "./components/MissionScroll";
import SageResponse from "./components/SageResponse";
import { GateId, VentureStage, SageFeedback, Badge } from "./types";
import {
  Compass,
  Award,
  BookOpen,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Flame,
  Info,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

const stages: VentureStage[] = [
  {
    id: 1,
    name: "Gate 1: Idea ➔ Validation",
    subtitle: "Turn assumptions into verified truth",
    from: "Idea",
    to: "Validation",
    theme: "cyan",
    questions: {
      win: "What was your biggest validation win or customer learning this week?",
      obstacle: "What obstacle or cognitive bias slowed down your discovery?",
      nextMission: "What is your next hypothesis to test with users?",
      winPlaceholder: "e.g., We interviewed 10 target developers and discovered 8 of them struggle with our exact database problem.",
      obstaclePlaceholder: "e.g., Struggled to find devs willing to jump on a call, and realized our interview questions were too leading.",
      nextMissionPlaceholder: "e.g., Launch a minimal Figma prototype on Friday and measure if 50%+ are willing to sign up."
    }
  },
  {
    id: 2,
    name: "Gate 2: Validation ➔ Revenue",
    subtitle: "Exchange value for commitment",
    from: "Validation",
    to: "Revenue",
    theme: "rose",
    questions: {
      win: "What was your biggest traction or pricing milestone this week?",
      obstacle: "What is the biggest barrier preventing people from paying you today?",
      nextMission: "What is your plan to secure your first (or next) paid transaction?",
      winPlaceholder: "e.g., We pitch-tested our $29/mo pricing plan on 4 calls, and 2 users said they would pay today if built.",
      obstaclePlaceholder: "e.g., Users say they like the tool, but they lack budget approval power, meaning we're talking to the wrong buyers.",
      nextMissionPlaceholder: "e.g., Send pre-payment invoice links to the 2 warm prospects with a 30% early-bird discount."
    }
  },
  {
    id: 3,
    name: "Gate 3: Revenue ➔ Sustainability",
    subtitle: "Scale operations without burning out",
    from: "Revenue",
    to: "Sustainability",
    theme: "emerald",
    questions: {
      win: "What operational system or growth loop worked best this week?",
      obstacle: "What bottleneck is threatening your long-term sanity or unit economics?",
      nextMission: "What is your primary focus to achieve steady break-even or scalability?",
      winPlaceholder: "e.g., Automated our onboarding emails, increasing the 7-day user retention rate from 20% to 45%.",
      obstaclePlaceholder: "e.g., Spend 10 hours a week manually fixing server bugs, leaving almost no time for product design.",
      nextMissionPlaceholder: "e.g., Set up automated database backups and hire a freelance contractor to handle Level-1 support."
    }
  }
];

const badges: Record<GateId, Badge> = {
  1: {
    id: "badge-1",
    name: "Hypothesis Seer",
    description: "Successfully confronted assumptions by engaging directly with target customers to extract raw, unbiased validation data.",
    icon: "👁️",
    color: "#22d3ee"
  },
  2: {
    id: "badge-2",
    name: "Value Alchemist",
    description: "Converted validation into commitment, demonstrating that users are ready to exchange real resources for your product.",
    icon: "🪙",
    color: "#fb7185"
  },
  3: {
    id: "badge-3",
    name: "Infinite Voyager",
    description: "Designed a sustainable, repeating engine of revenue, operations, and balance to fuel the venture indefinitely.",
    icon: "🌿",
    color: "#34d399"
  }
};

export default function App() {
  // Load initial state from Local Storage to preserve user effort
  const [activeGate, setActiveGate] = useState<GateId>(() => {
    const saved = localStorage.getItem("gates_activeGate");
    return saved ? (parseInt(saved) as GateId) : 1;
  });

  const [unlockedGates, setUnlockedGates] = useState<GateId[]>(() => {
    const saved = localStorage.getItem("gates_unlockedGates");
    return saved ? JSON.parse(saved) : [1];
  });

  const [completedGates, setCompletedGates] = useState<GateId[]>(() => {
    const saved = localStorage.getItem("gates_completedGates");
    return saved ? JSON.parse(saved) : [];
  });

  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem("gates_xp");
    return saved ? parseInt(saved) : 0;
  });

  const [feedbackData, setFeedbackData] = useState<Record<GateId, SageFeedback | null>>(() => {
    const saved = localStorage.getItem("gates_feedbackData");
    return saved ? JSON.parse(saved) : { 1: null, 2: null, 3: null };
  });

  const [explorerState, setExplorerState] = useState<"idle" | "walking" | "celebrating">("idle");
  const [currentScrollGate, setCurrentScrollGate] = useState<GateId | null>(null);
  const [currentFeedbackGate, setCurrentFeedbackGate] = useState<GateId | null>(null);
  const [isSubmittingScroll, setIsSubmittingScroll] = useState(false);
  const [floatingXp, setFloatingXp] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<GateId>(1);
  const [showCongratulations, setShowCongratulations] = useState(false);

  // Sync state with Local Storage
  useEffect(() => {
    localStorage.setItem("gates_activeGate", activeGate.toString());
    localStorage.setItem("gates_unlockedGates", JSON.stringify(unlockedGates));
    localStorage.setItem("gates_completedGates", JSON.stringify(completedGates));
    localStorage.setItem("gates_xp", xp.toString());
    localStorage.setItem("gates_feedbackData", JSON.stringify(feedbackData));
  }, [activeGate, unlockedGates, completedGates, xp, feedbackData]);

  // Handle gate click from landscape
  const handleGateClick = (id: GateId) => {
    // If completed or active, allow writing/re-writing or viewing Sage feedback
    if (completedGates.includes(id)) {
      // If we already have feedback, show the feedback immediately, with an option to re-challenge
      if (feedbackData[id]) {
        setCurrentFeedbackGate(id);
      } else {
        setCurrentScrollGate(id);
      }
    } else {
      setCurrentScrollGate(id);
    }
  };

  // Submit weekly mission scroll responses to server-side Gemini Sage
  const handleScrollSubmit = async (win: string, obstacle: string, nextMission: string) => {
    if (!currentScrollGate) return;
    setIsSubmittingScroll(true);

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gateId: currentScrollGate,
          win,
          obstacle,
          nextMission
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to consult the Sage. Please try again.");
      }

      const result = (await response.json()) as SageFeedback;

      // Update feedback data
      setFeedbackData((prev) => ({
        ...prev,
        [currentScrollGate]: result
      }));

      // Close scroll form & open the evaluation response
      const evaluatedGate = currentScrollGate;
      setCurrentScrollGate(null);
      setCurrentFeedbackGate(evaluatedGate);

    } catch (error: any) {
      alert(error.message || "Something went wrong. Let's try again.");
    } finally {
      setIsSubmittingScroll(false);
    }
  };

  // Claims the badge and triggers the traveler's march towards the next gate
  const handleProceed = () => {
    if (!currentFeedbackGate) return;
    const current = currentFeedbackGate;
    setCurrentFeedbackGate(null);

    // If this gate is not already completed, complete it
    const isFirstTimeCompletion = !completedGates.includes(current);

    if (isFirstTimeCompletion) {
      setCompletedGates((prev) => [...prev, current]);
      
      // Floating XP trigger
      setFloatingXp(150);
      setXp((prev) => prev + 150);
      setTimeout(() => setFloatingXp(null), 2500);

      // Determine next steps
      if (current < 3) {
        const next = (current + 1) as GateId;
        
        // Walk animation trigger
        setExplorerState("walking");
        
        // Wait for character to walk to the next gate
        setTimeout(() => {
          setUnlockedGates((prev) => {
            if (!prev.includes(next)) return [...prev, next];
            return prev;
          });
          setActiveGate(next);
          setExplorerState("celebrating");

          // Stop celebration after a moment
          setTimeout(() => {
            setExplorerState("idle");
          }, 3500);
        }, 1500);

      } else {
        // Complete final Gate 3!
        setExplorerState("celebrating");
        setShowCongratulations(true);
        setTimeout(() => setExplorerState("idle"), 4000);
      }
    }
  };

  // Dev state reset helper to help testing
  const resetAdventure = () => {
    if (confirm("Reset your journey coordinates back to Gate 1? All unlocked badges will be re-sealed.")) {
      setActiveGate(1);
      setUnlockedGates([1]);
      setCompletedGates([]);
      setXp(0);
      setFeedbackData({ 1: null, 2: null, 3: null });
      localStorage.clear();
      window.location.reload();
    }
  };

  // Level computation based on XP
  const computeLevel = () => {
    return Math.floor(xp / 150) + 1;
  };

  const computeLevelProgress = () => {
    return (xp % 150) / 1.5; // percent of current level
  };

  return (
    <div className="min-h-screen bg-[#030209] text-gray-100 flex flex-col cursor-none relative overflow-hidden pb-12 font-sans selection:bg-pink-600/30">
      
      {/* Background ambient light flare */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-[#140b3d] to-transparent opacity-25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-emerald-950/10 rounded-full blur-3xl pointer-events-none" />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full flex-1 flex flex-col justify-between pt-6 relative z-10">
        
        {/* Top Header Bar */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-800 shadow-md">
              <Compass className="w-6 h-6 text-indigo-400 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-xl font-serif font-normal tracking-wide text-white">
                THE THREE GATES <span className="italic text-indigo-200">CHALLENGE</span>
              </h1>
              <p className="text-[9px] font-mono tracking-widest text-indigo-400 font-bold uppercase mt-1 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-pink-500 animate-pulse" /> Limitless Fellowship System
              </p>
            </div>
          </div>

          {/* User Experience (XP) & Levels */}
          <div className="flex items-center gap-4 bg-slate-900/40 border border-slate-800 backdrop-blur-md rounded-2xl p-2.5 pl-4 shadow-lg">
            {/* XP Floating indicator */}
            <AnimatePresence>
              {floatingXp && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: -45, scale: 1.1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bg-indigo-600 text-white text-xs font-mono font-black py-1 px-3 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)] flex items-center gap-1 z-50"
                >
                  <Sparkles className="w-3.5 h-3.5 animate-spin-slow" /> +{floatingXp} XP
                </motion.div>
              )}
            </AnimatePresence>

            {/* Profile email */}
            <div className="text-right sm:block hidden border-r border-slate-800 pr-4">
              <p className="text-[9px] text-slate-500 font-mono tracking-wider font-bold">ACTIVE FELLOW</p>
              <p className="text-xs font-mono font-bold text-slate-300">hello@limitless.institute</p>
            </div>

            {/* Level Counter circle */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center font-sans text-sm font-bold text-white shadow-lg shadow-indigo-500/10">
              {computeLevel()}
            </div>

            {/* Progress line */}
            <div className="w-32">
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 mb-1">
                <span>SYSTEM LEVEL</span>
                <span>{xp % 150} / 150 XP</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900">
                <motion.div
                  animate={{ width: `${computeLevelProgress()}%` }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="h-full bg-gradient-to-r from-indigo-500 via-pink-500 to-emerald-400 rounded-full"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Middle Main Workspace Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-start">
          
          {/* Interactive Map Column (Spans 8 cols on desktop) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-serif font-normal tracking-tight flex items-center gap-2 text-slate-100">
                  <Compass className="w-4 h-4 text-indigo-400" /> Strategic Path of the Fellowship
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-0.5">
                  Click on an unlocked monumental gateway to receive the Venture Sage's briefing.
                </p>
              </div>

              {/* Reset state */}
              <button
                onClick={resetAdventure}
                className="cursor-none flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-850 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-slate-200 font-bold tracking-wide active:scale-95 transition-all"
              >
                <RefreshCw className="w-3 h-3 text-slate-500" />
                RESET PATH
              </button>
            </div>

            {/* Landscape Component wrapper */}
            <Landscape
              activeGate={activeGate}
              unlockedGates={unlockedGates}
              completedGates={completedGates}
              stages={stages}
              onGateClick={handleGateClick}
              explorerState={explorerState}
            />
          </div>

          {/* Side Info & Badges Column (Spans 4 cols on desktop) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Badges Shelf Panel */}
            <div className="bg-slate-900/40 border border-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-xl relative">
              <div className="absolute right-6 top-6 font-mono text-[9px] text-pink-500/60 flex items-center gap-1 tracking-wider uppercase font-bold">
                <Flame className="w-3 h-3 text-pink-500 animate-pulse" />
                <span>SHELF</span>
              </div>

              <h3 className="text-sm font-serif font-normal text-slate-100 tracking-wide flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" /> Secured Badges
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                Earned by demonstrating commitment and passing rigorous gateway evaluations.
              </p>

              {/* Badges Grid */}
              <div className="grid grid-cols-3 gap-3.5 mt-5">
                {(Object.keys(badges) as unknown as GateId[]).map((id) => {
                  const b = badges[id];
                  const isUnlocked = completedGates.includes(id);

                  return (
                    <motion.div
                      key={b.id}
                      whileHover={isUnlocked ? { scale: 1.05, y: -1 } : {}}
                      className={`p-3 rounded-xl border flex flex-col items-center text-center transition-all relative ${
                        isUnlocked
                          ? "bg-slate-950/60 shadow-md border-slate-800 cursor-none"
                          : "bg-slate-950/25 border-slate-950/50 opacity-20 select-none"
                      }`}
                    >
                      {/* Aura glowing circle */}
                      {isUnlocked && (
                        <div
                          className="absolute inset-2 rounded-full blur-xl opacity-20 animate-pulse"
                          style={{ backgroundColor: b.color }}
                        />
                      )}

                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-lg border mb-2 relative z-10"
                        style={{
                          borderColor: isUnlocked ? b.color : "#1e293b",
                          background: isUnlocked
                            ? `radial-gradient(circle, ${b.color}10 0%, ${b.color}30 100%)`
                            : "transparent",
                        }}
                      >
                        <span className={isUnlocked ? "drop-shadow-md" : "grayscale"}>
                          {isUnlocked ? b.icon : "🔒"}
                        </span>
                      </div>
                      <span className="text-[10px] font-sans font-semibold text-slate-100 leading-none">
                        {b.name}
                      </span>
                      <span className="text-[8px] font-mono font-bold text-slate-500 mt-1 uppercase tracking-wider">
                        {isUnlocked ? "UNLOCKED" : "SEALED"}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Fellowship Gate Guides Accordion Panel */}
            <div className="bg-slate-900/40 border border-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-xl">
              <h3 className="text-sm font-serif font-normal text-slate-100 tracking-wide flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-indigo-400" /> Challenge Codex
              </h3>

              {/* Guide Selector Tabs */}
              <div className="flex gap-1 bg-slate-950/80 border border-slate-900 rounded-xl p-1 mb-4">
                {stages.map((stage) => (
                  <button
                    key={stage.id}
                    onClick={() => setActiveTab(stage.id)}
                    className={`flex-1 py-1.5 px-2 text-[10px] font-mono font-bold rounded-lg cursor-none text-center transition-all ${
                      activeTab === stage.id
                        ? "bg-slate-900 text-indigo-400 border border-slate-800"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    GATE 0{stage.id}
                  </button>
                ))}
              </div>

              {/* Tab Content details */}
              {stages.map((stage) => {
                if (activeTab !== stage.id) return null;
                const isCompleted = completedGates.includes(stage.id);

                return (
                  <div key={stage.id} className="space-y-3.5 font-sans text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono font-bold text-indigo-400 tracking-widest uppercase">
                        STAGE 0{stage.id} OVERVIEW
                      </span>
                      {isCompleted && (
                        <span className="flex items-center gap-1 text-[9px] text-emerald-400 font-mono font-bold tracking-wider">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> SECURED
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-serif font-normal text-slate-100">
                      {stage.name}
                    </h4>
                    <p className="text-slate-400 leading-relaxed font-sans text-xs">
                      The core transition of this gate is navigating from{" "}
                      <strong className="text-indigo-300 font-semibold">{stage.from}</strong> to{" "}
                      <strong className="text-emerald-300 font-semibold">{stage.to}</strong>.
                    </p>
                    <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2.5">
                      <div className="flex items-start gap-1.5 text-[11px] leading-relaxed">
                        <span className="text-indigo-400 font-bold font-mono">GOAL //</span>
                        <p className="text-slate-300">
                          Prove absolute viability by matching client demand metrics with repeatable value.
                        </p>
                      </div>
                      <div className="flex items-start gap-1.5 text-[11px] leading-relaxed">
                        <span className="text-pink-400 font-bold font-mono">FOCUS //</span>
                        <p className="text-slate-300">
                          Overcoming confirmation biases, testing exact pricing elasticity, and scaling ops.
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </main>

        {/* Footer info brand / System details */}
        <footer className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
            <span>LIMITLESS FELLOWSHIP SYSTEM v2.5</span>
            <span>•</span>
            <span>SECURE GEMINI ACCELERATOR</span>
          </div>
          <div className="text-[11px] text-slate-500 font-mono flex items-center gap-1.5">
            <span>Designed for elite fellows</span>
            <span>•</span>
            <span className="text-slate-400 hover:text-white font-medium cursor-none">Limitless Institute</span>
          </div>
        </footer>

      </div>

      {/* Overlays and Modals */}
      <AnimatePresence>
        
        {/* Challenge Form Modal Scroll */}
        {currentScrollGate && (
          <MissionScroll
            key="mission-scroll"
            gateId={currentScrollGate}
            stage={stages[currentScrollGate - 1]}
            onClose={() => setCurrentScrollGate(null)}
            onSubmit={handleScrollSubmit}
            isSubmitting={isSubmittingScroll}
          />
        )}

        {/* Sage Response Evaluation Feedback */}
        {currentFeedbackGate && feedbackData[currentFeedbackGate] && (
          <SageResponse
            key="sage-response"
            gateId={currentFeedbackGate}
            feedback={feedbackData[currentFeedbackGate]!}
            badge={badges[currentFeedbackGate]}
            onProceed={handleProceed}
          />
        )}

        {/* Final Adventure Completed Congratulations Dialog */}
        {showCongratulations && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030408]/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="w-full max-w-md p-8 md:p-10 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-[0_24px_50px_rgba(0,0,0,0.8)] text-center relative overflow-hidden"
            >
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.1)_0%,transparent_70%)] pointer-events-none" />
              
              <div className="relative z-10 py-2 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-6 text-3xl animate-bounce">
                  🌿
                </div>

                <h2 className="text-3xl font-serif text-white tracking-tight font-normal">
                  Fellowship <span className="italic text-emerald-200">Accomplished</span>
                </h2>
                <span className="inline-block mt-2 text-[9px] font-mono tracking-widest text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-3 py-1 rounded-full font-bold uppercase">
                  INFINITE VENTURE SECURED
                </span>

                <p className="text-xs text-slate-400 mt-4 leading-relaxed max-w-xs mx-auto font-sans">
                  By unlocking all three strategic gates—from initial Idea validation, through early sales commitment, to sustainable operations—you have demonstrated the supreme caliber of a Limitless Fellow.
                </p>

                <div className="mt-8 space-y-3 w-full">
                  <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl text-center">
                    <span className="text-[9px] text-slate-500 font-mono block tracking-wider uppercase">FINAL CUMULATIVE SCORE</span>
                    <span className="text-2xl font-serif text-amber-400 mt-0.5 block">{xp} XP ACHIEVED</span>
                  </div>

                  <button
                    onClick={() => setShowCongratulations(false)}
                    className="w-full cursor-none py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-medium text-sm tracking-wide shadow-lg shadow-emerald-500/10 active:scale-95 transition-all"
                  >
                    Return to Fellowship Map
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
