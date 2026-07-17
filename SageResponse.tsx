import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SageFeedback, Badge, GateId } from "../types";
import { Award, Sparkles, Flame, Play, Lightbulb, Compass, AlertTriangle, ArrowRight, Activity, CheckCircle, ShieldAlert } from "lucide-react";

interface SageResponseProps {
  key?: React.Key;
  gateId: GateId;
  feedback: SageFeedback;
  badge: Badge | null;
  onProceed: () => void;
}

export default function SageResponse({
  gateId,
  feedback,
  badge,
  onProceed,
}: SageResponseProps) {
  const [xpClaimed, setXpClaimed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030408]/85 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.95, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 15, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="relative w-full max-w-xl my-6 bg-slate-900/90 border border-slate-800 backdrop-blur-xl rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.8)] overflow-hidden text-slate-100 select-none"
      >
        {/* Subtle background gradient orb */}
        <div className="absolute inset-x-0 top-0 h-40 bg-indigo-500/5 blur-3xl pointer-events-none" />

        {/* Header section */}
        <div className="relative border-b border-slate-800/80 px-8 py-6 text-center flex flex-col items-center">
          <div className="absolute right-4 top-4 flex items-center gap-1.5 px-2.5 py-1 bg-slate-950/80 border border-slate-800 rounded-full font-mono text-[9px] text-indigo-400 font-semibold tracking-wider">
            <Compass className="w-2.5 h-2.5 animate-spin-slow" />
            <span>SAGE FEEDBACK TRANSMISSION</span>
          </div>

          <div className="inline-flex p-2 bg-indigo-600/10 rounded-full text-indigo-400 mb-3 border border-indigo-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-3xl font-serif text-white font-normal tracking-tight">
            Venture Counsel <span className="italic text-indigo-200">Decided</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-mono tracking-wide uppercase">
            SAGE STRATEGIC EVALUATION SECURED // CONNECTIVITY LEVEL: OPTIMAL
          </p>
        </div>

        {/* Content Body */}
        <div className="p-8 space-y-5 max-h-[440px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
          
          {/* 🏆 Achievement */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-4 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/10 shadow-sm"
          >
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 h-fit border border-emerald-500/15">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold mb-1">
                VENTURE ACHIEVEMENT VALIDATED
              </h4>
              <p className="text-sm text-emerald-100/90 leading-relaxed font-sans">
                {feedback.achievement}
              </p>
            </div>
          </motion.div>

          {/* ⚠️ Risk */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-4 p-4 rounded-xl bg-rose-950/20 border border-rose-500/10 shadow-sm"
          >
            <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 h-fit border border-rose-500/15">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-rose-400 font-bold mb-1">
                RISK MITIGATION ANALYSIS
              </h4>
              <p className="text-sm text-rose-100/90 leading-relaxed font-sans">
                {feedback.risk}
              </p>
            </div>
          </motion.div>

          {/* 🚀 Next Mission */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4 p-4 rounded-xl bg-sky-950/20 border border-sky-500/10 shadow-sm"
          >
            <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 h-fit border border-sky-500/15">
              <ArrowRight className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold mb-1">
                CALIBRATED MILESTONE TARGET
              </h4>
              <p className="text-sm text-sky-100/90 leading-relaxed font-sans">
                {feedback.nextMission}
              </p>
            </div>
          </motion.div>

          {/* 💡 Coaching Insight */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 p-4 rounded-xl bg-indigo-950/25 border border-indigo-500/10 shadow-sm"
          >
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 h-fit border border-indigo-500/15">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-bold mb-1">
                STRATEGIC FELLOW INSIGHT
              </h4>
              <p className="text-sm text-indigo-100/90 leading-relaxed font-sans italic">
                "{feedback.insight}"
              </p>
            </div>
          </motion.div>

          {/* Badge Unlocked Celebration Box */}
          {badge && (
            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="mt-6 p-5 rounded-xl bg-gradient-to-r from-indigo-950/30 to-pink-950/20 border border-pink-500/20 shadow-md flex items-center justify-between overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,#ec4899_0%,transparent_65%)] opacity-10 pointer-events-none" />

              <div className="flex items-center gap-4 relative z-10">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold border-2 animate-float-slow shrink-0"
                  style={{
                    borderColor: badge.color,
                    boxShadow: `0 0 15px ${badge.color}30`,
                    background: `radial-gradient(circle, ${badge.color}10 0%, ${badge.color}30 100%)`,
                  }}
                >
                  <span className="text-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">{badge.icon}</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-pink-400 tracking-widest font-bold flex items-center gap-1 uppercase">
                    <Flame className="w-3 h-3 text-pink-400 animate-pulse" /> NEW BADGE EARNED!
                  </span>
                  <h4 className="text-sm font-sans font-semibold text-slate-100 mt-0.5">
                    {badge.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 max-w-[240px] leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>

              {/* +250 XP claim button */}
              <motion.div
                onClick={() => setXpClaimed(true)}
                whileHover={{ scale: 1.05 }}
                className={`relative z-10 px-4 py-2 rounded-lg border text-center flex flex-col justify-center items-center cursor-none group transition-all duration-300 ${
                  xpClaimed 
                    ? "bg-emerald-950/30 border-emerald-500/20 text-emerald-400" 
                    : "bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-400"
                }`}
              >
                <span className="text-[8px] font-mono tracking-wider font-bold leading-none">{xpClaimed ? "SECURED" : "CLAIM"}</span>
                <span className="text-xs font-mono font-bold leading-none mt-1 group-hover:scale-105 transition-transform flex items-center gap-0.5">
                  {xpClaimed ? "✓ VERIFIED" : "+150 XP"}
                </span>
              </motion.div>
            </motion.div>
          )}

        </div>

        {/* Action proceeding button Footer */}
        <div className="border-t border-slate-800/80 bg-slate-950/40 px-8 py-5 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <p className="text-[10px] text-slate-400 font-mono tracking-wide max-w-xs text-center sm:text-left">
            EVALUATION COMPLETE // SUBSEQUENT GATE SYSTEM WILL COMMENCE INITIALIZATION ONCE TRANSIT INITIATED.
          </p>
          <button
            onClick={onProceed}
            className="cursor-none w-full sm:w-auto py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-medium text-xs tracking-wider uppercase shadow-lg hover:shadow-indigo-500/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            Initiate Transit
            <Play className="w-3 h-3 fill-current ml-0.5 text-indigo-200" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

