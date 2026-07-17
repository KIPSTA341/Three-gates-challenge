import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GateId, VentureStage, SageFeedback } from "../types";
import { BookOpen, Sparkles, X, ChevronRight, MessageSquare, Compass, ShieldAlert, FileText, ArrowRight, Activity } from "lucide-react";

interface MissionScrollProps {
  key?: React.Key;
  gateId: GateId;
  stage: VentureStage;
  onClose: () => void;
  onSubmit: (win: string, obstacle: string, nextMission: string) => Promise<void>;
  isSubmitting: boolean;
}

export default function MissionScroll({
  gateId,
  stage,
  onClose,
  onSubmit,
  isSubmitting,
}: MissionScrollProps) {
  const [win, setWin] = useState("");
  const [obstacle, setObstacle] = useState("");
  const [nextMission, setNextMission] = useState("");
  const [errors, setErrors] = useState<{ win?: string; obstacle?: string; nextMission?: string }>({});

  const [loadingStep, setLoadingStep] = useState(0);
  const loadingQuotes = [
    "Venture Sage is aligning the tactical matrices...",
    "Analyzing your weekly milestones & validation metrics...",
    "Consulting the database of elite Limitless Fellows...",
    "Formulating calculated market countermeasures...",
    "Synthesizing your bespoke strategic feedback report..."
  ];

  // Rotate loading messages while submitting
  useEffect(() => {
    if (!isSubmitting) return;
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % loadingQuotes.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [isSubmitting]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { win?: string; obstacle?: string; nextMission?: string } = {};

    if (!win.trim() || win.length < 10) {
      newErrors.win = "The Sage requests a deeper description of your achievement (min 10 characters).";
    }
    if (!obstacle.trim() || obstacle.length < 10) {
      newErrors.obstacle = "Please share the obstacle you faced so the Sage can provide guidance (min 10 characters).";
    }
    if (!nextMission.trim() || nextMission.length < 10) {
      newErrors.nextMission = "What is your next concrete milestone? Share at least a sentence.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit(win, obstacle, nextMission);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030408]/85 backdrop-blur-md overflow-y-auto"
    >
      <AnimatePresence mode="wait">
        {!isSubmitting ? (
          /* Sleek Modern Modal Container */
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative w-full max-w-xl my-8 bg-slate-900/90 border border-slate-800 backdrop-blur-xl rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Minimal High-End Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-50 cursor-none w-8 h-8 rounded-full bg-slate-950/60 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 flex items-center justify-center group active:scale-95 transition-all"
              title="Close Panel"
            >
              <X className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
            </button>

            {/* Glowing top line (matches active gate color accent) */}
            <div 
              className="h-1 w-full bg-gradient-to-r"
              style={{
                background: gateId === 1 
                  ? "linear-gradient(90deg, #38bdf8, #818cf8)" 
                  : gateId === 2 
                  ? "linear-gradient(90deg, #fb7185, #f472b6)" 
                  : "linear-gradient(90deg, #34d399, #059669)"
              }}
            />

            {/* Card Content Panel */}
            <div className="p-8 md:p-10 text-slate-100 relative">
              {/* Subtle background monogram design */}
              <div className="absolute top-10 right-10 opacity-[0.02] pointer-events-none">
                <Compass className="w-48 h-48 text-white stroke-[1]" />
              </div>

              {/* Header section with brand feel */}
              <div className="mb-8">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-indigo-400 uppercase font-semibold mb-2">
                  <Activity className="w-3 h-3 text-indigo-400" />
                  <span>GATEWAY BRIEFING 0{gateId}</span>
                </div>
                <h2 className="text-3xl font-serif text-white font-normal tracking-tight">
                  Venture Alignment <span className="italic text-indigo-200">Challenge</span>
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-semibold text-slate-300">
                    {stage.name}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-xs text-slate-400">
                    {stage.subtitle}
                  </span>
                </div>
              </div>

              {/* Form fields */}
              <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10 font-sans">
                
                {/* Question 1: WIN */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                    <span className="text-indigo-400">01 //</span> {stage.questions.win}
                  </label>
                  <textarea
                    rows={2}
                    value={win}
                    onChange={(e) => setWin(e.target.value)}
                    placeholder={stage.questions.winPlaceholder}
                    className="w-full bg-slate-950/60 text-slate-100 text-sm border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl p-3 placeholder-slate-500 transition-all cursor-none resize-none"
                  />
                  {errors.win && (
                    <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" /> {errors.win}
                    </p>
                  )}
                </div>

                {/* Question 2: OBSTACLE */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                    <span className="text-pink-400">02 //</span> {stage.questions.obstacle}
                  </label>
                  <textarea
                    rows={2}
                    value={obstacle}
                    onChange={(e) => setObstacle(e.target.value)}
                    placeholder={stage.questions.obstaclePlaceholder}
                    className="w-full bg-slate-950/60 text-slate-100 text-sm border border-slate-800 focus:border-pink-500 focus:ring-1 focus:ring-pink-500/30 rounded-xl p-3 placeholder-slate-500 transition-all cursor-none resize-none"
                  />
                  {errors.obstacle && (
                    <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" /> {errors.obstacle}
                    </p>
                  )}
                </div>

                {/* Question 3: NEXT MISSION */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                    <span className="text-emerald-400">03 //</span> {stage.questions.nextMission}
                  </label>
                  <textarea
                    rows={2}
                    value={nextMission}
                    onChange={(e) => setNextMission(e.target.value)}
                    placeholder={stage.questions.nextMissionPlaceholder}
                    className="w-full bg-slate-950/60 text-slate-100 text-sm border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 rounded-xl p-3 placeholder-slate-500 transition-all cursor-none resize-none"
                  />
                  {errors.nextMission && (
                    <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" /> {errors.nextMission}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <div className="pt-4 border-t border-slate-800/80">
                  <button
                    type="submit"
                    className="w-full cursor-none py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-medium text-sm tracking-wide shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-200 animate-spin-slow" />
                    Submit to the Sage
                    <ArrowRight className="w-4 h-4 text-indigo-200 ml-1" />
                  </button>
                  <p className="text-center text-[10px] text-slate-500 font-mono tracking-wider mt-3">
                    ALL SECTIONS MANDATORY // BESPOKE ANALYTICS WILL COMMENCE ON SUBMISSION
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        ) : (
          /* Premium Analytical Loading Screen during evaluation */
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-md p-8 md:p-10 rounded-2xl bg-slate-950 border border-slate-800 text-center relative overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.8)]"
          >
            {/* Elegant telemetry line-art backgrounds */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="w-56 h-56 rounded-full border border-dashed border-indigo-500"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="w-36 h-36 rounded-full border border-dashed border-pink-500 absolute"
              />
            </div>

            {/* Glowing high-tech indicator */}
            <div className="relative z-10 flex flex-col items-center justify-center py-6">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  filter: [
                    "drop-shadow(0 0 10px rgba(99, 102, 241, 0.3))",
                    "drop-shadow(0 0 20px rgba(244, 114, 182, 0.6))",
                    "drop-shadow(0 0 10px rgba(99, 102, 241, 0.3))",
                  ],
                }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 via-violet-600 to-pink-500 flex items-center justify-center mb-6"
              >
                <Compass className="w-7 h-7 text-white animate-spin-slow" />
              </motion.div>

              <span className="text-[10px] font-mono tracking-widest text-indigo-400 font-bold uppercase mb-1">
                COACHING ENGINE ACTIVE
              </span>
              <h3 className="text-xl font-serif text-white tracking-wide font-normal">
                Consulting the <span className="italic text-indigo-200">Venture Sage</span>
              </h3>
              
              <div className="h-10 mt-4 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={loadingStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xs text-slate-400 max-w-xs font-mono tracking-wide px-4"
                  >
                    {loadingQuotes[loadingStep]}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Progress Bar indicator */}
              <div className="w-full bg-slate-900 h-1.5 rounded-full mt-8 overflow-hidden border border-slate-800 max-w-[200px]">
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1/2 h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

