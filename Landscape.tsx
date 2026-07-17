import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GateId, GateStatus, VentureStage } from "../types";
import Explorer from "./Explorer";
import { Lock, Unlock, Compass, Sparkles, Award, Shield, Cpu, Activity, Orbit } from "lucide-react";

interface LandscapeProps {
  activeGate: GateId;
  unlockedGates: GateId[];
  completedGates: GateId[];
  stages: VentureStage[];
  onGateClick: (id: GateId) => void;
  explorerState: "idle" | "walking" | "celebrating";
}

export default function Landscape({
  activeGate,
  unlockedGates,
  completedGates,
  stages,
  onGateClick,
  explorerState,
}: LandscapeProps) {
  const [lights, setLights] = useState<{ id: number; left: number; bottom: number; size: number; speed: number; opacity: number }[]>([]);
  const [shakeGateId, setShakeGateId] = useState<GateId | null>(null);

  // Generate continuous floating ambient light particles (highly refined, tiny, slow)
  useEffect(() => {
    setLights(
      Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        bottom: Math.random() * 100,
        size: Math.random() * 2 + 1.5,
        speed: 0.15 + Math.random() * 0.25,
        opacity: 0.3 + Math.random() * 0.5,
      }))
    );
  }, []);

  // Update floating light positions
  useEffect(() => {
    const interval = setInterval(() => {
      setLights((prev) =>
        prev.map((l) => {
          let nextBottom = l.bottom + l.speed;
          if (nextBottom > 105) {
            nextBottom = -5;
            return { ...l, bottom: nextBottom, left: Math.random() * 100 };
          }
          return { ...l, bottom: nextBottom };
        })
      );
    }, 40);

    return () => clearInterval(interval);
  }, []);

  const handleGateClick = (id: GateId, isUnlocked: boolean) => {
    if (!isUnlocked) {
      setShakeGateId(id);
      setTimeout(() => setShakeGateId(null), 600);
      return;
    }
    onGateClick(id);
  };

  // Get coordinates for gates and explorer
  const getGateCoords = (id: GateId) => {
    switch (id) {
      case 1:
        return { left: "20%", top: "52%" };
      case 2:
        return { left: "50%", top: "36%" };
      case 3:
        return { left: "80%", top: "20%" };
    }
  };

  const getExplorerCoords = () => {
    switch (activeGate) {
      case 1:
        return { left: "20%", top: "68%" };
      case 2:
        return { left: "50%", top: "52%" };
      case 3:
        return { left: "80%", top: "36%" };
    }
  };

  const getBackpackColor = () => {
    if (activeGate === 1) return "#38bdf8"; // Validation sky blue
    if (activeGate === 2) return "#fb7185"; // Revenue rose
    return "#34d399"; // Sustainability emerald
  };

  return (
    <div className="relative w-full h-[520px] bg-gradient-to-b from-[#0b0c16] via-[#10132b] to-[#04050d] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl select-none">
      
      {/* Editorial Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-950/30 via-transparent to-transparent opacity-90" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000_60%,transparent_100%)] opacity-10" />

      {/* Floating Refined Sparks */}
      {lights.map((l) => (
        <div
          key={l.id}
          className="absolute rounded-full pointer-events-none transition-all duration-300"
          style={{
            left: `${l.left}%`,
            bottom: `${l.bottom}%`,
            width: `${l.size}px`,
            height: `${l.size}px`,
            opacity: l.opacity,
            backgroundColor: "#fff",
            boxShadow: `0 0 ${l.size * 3}px rgba(255, 255, 255, 0.8), 0 0 ${l.size * 6}px rgba(99, 102, 241, 0.4)`,
          }}
        />
      ))}

      {/* Ambient Large Color Orbs in Background */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-sky-500/5 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-pink-500/5 blur-[120px] pointer-events-none" style={{ animationDelay: "2s" }} />

      {/* Modern Topographical/Architectural Terrain Wireframe lines */}
      <div className="absolute bottom-0 w-full h-44 opacity-25 pointer-events-none">
        <svg viewBox="0 0 1000 200" className="w-full h-full text-slate-700/40 fill-none stroke-current" strokeWidth="0.75">
          <path d="M0,160 Q 250,110 500,160 T 1000,160" />
          <path d="M0,175 Q 250,130 500,175 T 1000,175" />
          <path d="M0,190 Q 250,150 500,190 T 1000,190" />
          {/* Vertical alignment vectors */}
          <line x1="200" y1="120" x2="200" y2="200" strokeDasharray="3 6" className="opacity-40" />
          <line x1="500" y1="90" x2="500" y2="200" strokeDasharray="3 6" className="opacity-40" />
          <line x1="800" y1="60" x2="800" y2="200" strokeDasharray="3 6" className="opacity-40" />
        </svg>
      </div>

      {/* Premium Minimal Vector Hills */}
      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-[#04050d] to-transparent pointer-events-none">
        <svg viewBox="0 0 1000 200" className="w-full h-full text-[#0a0b16] fill-current opacity-80">
          <path d="M0,180 C 150,140 250,170 400,150 C 550,130 650,160 800,140 C 900,130 950,140 1000,140 L 1000,200 L 0,200 Z" />
        </svg>
      </div>

      {/* Elegant Flight Path / Adventure Line (Minimalist dotted & glowing solid) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M 200 340 C 350 340, 350 240, 500 240 C 650 240, 650 140, 800 140"
          fill="none"
          stroke="url(#pathGlow)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="4 6"
          className="opacity-60"
        />
        <path
          d="M 200 340 C 350 340, 350 240, 500 240 C 650 240, 650 140, 800 140"
          fill="none"
          stroke="url(#pathGlowSolid)"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="path-dash-glow opacity-30"
        />
        
        <defs>
          <linearGradient id="pathGlow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="pathGlowSolid" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
      </svg>

      {/* Gates (Redesigned as Futuristic Geometric Monuments) */}
      {stages.map((stage) => {
        const coords = getGateCoords(stage.id);
        const isUnlocked = unlockedGates.includes(stage.id);
        const isCompleted = completedGates.includes(stage.id);
        const isActive = activeGate === stage.id;
        const isShaking = shakeGateId === stage.id;

        // Visual status mappings for premium look
        let glowColor = "rgba(148, 163, 184, 0.15)";
        let themeColor = "text-slate-500";
        let statusLabel = "LOCKED";
        let statusClass = "bg-slate-950/40 border-slate-800 text-slate-500";

        if (isCompleted) {
          glowColor = "rgba(52, 211, 153, 0.3)";
          themeColor = "text-emerald-400";
          statusLabel = "SECURED";
          statusClass = "bg-emerald-950/40 border-emerald-500/20 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.15)]";
        } else if (isUnlocked) {
          if (stage.id === 1) {
            glowColor = "rgba(56, 189, 248, 0.35)";
            themeColor = "text-sky-400";
          } else if (stage.id === 2) {
            glowColor = "rgba(251, 113, 133, 0.35)";
            themeColor = "text-rose-400";
          } else {
            glowColor = "rgba(52, 211, 153, 0.35)";
            themeColor = "text-emerald-400";
          }
          statusLabel = "ACTIVE";
          statusClass = `bg-indigo-950/40 border-indigo-500/20 text-indigo-300 shadow-[0_0_8px_rgba(99,102,241,0.15)]`;
        }

        // We build gorgeous futuristic visual monuments depending on stage
        const renderMonumentIcon = () => {
          if (isCompleted) {
            return <Award className="w-5 h-5 text-emerald-400" />;
          }
          if (!isUnlocked) {
            return <Lock className="w-4 h-4 text-slate-500" />;
          }
          if (stage.id === 1) {
            return <Cpu className="w-5 h-5 text-sky-400" />;
          }
          if (stage.id === 2) {
            return <Activity className="w-5 h-5 text-rose-400" />;
          }
          return <Orbit className="w-5 h-5 text-emerald-400" />;
        };

        const renderMonumentGeometry = () => {
          // Glass panel and alignment ring rendering
          return (
            <div className="relative w-24 h-36 flex items-center justify-center">
              
              {/* Floating alignment circle around the monument */}
              {(isUnlocked || isCompleted) && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: isActive ? 12 : 30, repeat: Infinity, ease: "linear" }}
                  className="absolute w-24 h-24 rounded-full border border-dashed opacity-25 pointer-events-none"
                  style={{
                    borderColor: isCompleted ? "#10b981" : (stage.id === 1 ? "#38bdf8" : (stage.id === 2 ? "#fb7185" : "#34d399")),
                  }}
                />
              )}

              {/* Vertical Laser Beam alignment line */}
              {isActive && (
                <motion.div
                  initial={{ opacity: 0.1, height: "40px" }}
                  animate={{ opacity: [0.2, 0.6, 0.2], height: ["60px", "100px", "60px"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-20 w-[1px] blur-[1px] pointer-events-none"
                  style={{
                    background: `linear-gradient(to top, ${isCompleted ? "#10b981" : (stage.id === 1 ? "#38bdf8" : (stage.id === 2 ? "#fb7185" : "#34d399"))}, transparent)`,
                  }}
                />
              )}

              {/* Architectural monolith structure */}
              <div className="relative flex flex-col items-center">
                {/* 1. Monolith Glass panels */}
                <div className="w-10 h-24 rounded-lg bg-slate-900/80 border border-slate-800 backdrop-blur-md relative flex flex-col items-center justify-between p-2 shadow-2xl transition-all duration-300 group-hover:border-slate-700/80">
                  
                  {/* Glowing vertical circuitry strip */}
                  <div className="absolute inset-y-0 left-1/2 w-[1px] bg-slate-800 pointer-events-none" />

                  {/* Corner metallic brackets */}
                  <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-slate-700 rounded-tl" />
                  <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-slate-700 rounded-tr" />
                  <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-slate-700 rounded-bl" />
                  <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-slate-700 rounded-br" />

                  {/* Top beacon */}
                  <div className="flex items-center justify-center relative w-full h-2">
                    <motion.div
                      animate={{ opacity: isUnlocked ? [0.4, 1, 0.4] : 0.2 }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-1.5 h-1.5 rounded-full bg-slate-400"
                      style={{
                        backgroundColor: isCompleted ? "#34d399" : (isUnlocked ? (stage.id === 1 ? "#38bdf8" : (stage.id === 2 ? "#fb7185" : "#34d399")) : "#64748b"),
                        boxShadow: (isUnlocked || isCompleted) ? `0 0 6px ${isCompleted ? "#34d399" : (stage.id === 1 ? "#38bdf8" : "#fb7185")}` : "none"
                      }}
                    />
                  </div>

                  {/* Center Core: Symbolic Sphere */}
                  <div className="relative w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center z-10 shadow-inner">
                    {/* Glowing background energy core */}
                    {(isUnlocked || isCompleted) && (
                      <motion.div
                        animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="absolute inset-1 rounded-full filter blur-[2px]"
                        style={{
                          backgroundColor: isCompleted ? "#10b981" : (stage.id === 1 ? "#38bdf8" : (stage.id === 2 ? "#fb7185" : "#34d399")),
                        }}
                      />
                    )}
                    <div className="relative z-10">
                      {renderMonumentIcon()}
                    </div>
                  </div>

                  {/* Base Coordinates label */}
                  <span className="text-[7px] font-mono tracking-widest text-slate-500 uppercase">
                    MNT-{stage.id}
                  </span>
                </div>

                {/* 2. Sleek Floating foundation support ring */}
                <div className="w-14 h-2.5 mt-1 border border-slate-800 rounded-full bg-slate-950/60 relative flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                </div>
              </div>
            </div>
          );
        };

        return (
          <motion.div
            key={stage.id}
            style={{
              position: "absolute",
              left: coords.left,
              top: coords.top,
              transform: "translate(-50%, -50%)",
            }}
            animate={
              isShaking
                ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                : { y: isActive ? [0, -6, 0] : 0 }
            }
            transition={
              isShaking
                ? { duration: 0.5 }
                : { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }
            className="z-20 flex flex-col items-center"
          >
            {/* Clickable Area Trigger */}
            <div
              onClick={() => handleGateClick(stage.id, isUnlocked)}
              className="group cursor-none relative flex flex-col items-center clickable-gate"
            >
              {/* Light glow behind monument */}
              <div
                className="absolute inset-0 -m-6 rounded-full blur-2xl opacity-40 transition-all duration-700 group-hover:scale-135 group-hover:opacity-60"
                style={{ backgroundColor: glowColor }}
              />

              {/* Render Beautiful Geometric Monument */}
              {renderMonumentGeometry()}

              {/* Sophisticated Editorial Stage Labels */}
              <div className="mt-2 text-center flex flex-col items-center">
                <span className="text-[8px] font-mono tracking-widest text-indigo-400/80 uppercase font-semibold">
                  GATEWAY 0{stage.id}
                </span>
                <h3 className="text-sm font-sans font-medium tracking-tight text-white/90 group-hover:text-white transition-colors mt-0.5">
                  {stage.name}
                </h3>
                <span className={`inline-block mt-2 text-[8px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-md border ${statusClass}`}>
                  {statusLabel}
                </span>
              </div>
            </div>

            {/* Locked shake info alert popup */}
            <AnimatePresence>
              {isShaking && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: -30 }}
                  exit={{ opacity: 0 }}
                  className="absolute bg-slate-950 border border-red-500/30 text-red-200 text-[10px] px-3 py-1.5 rounded-lg shadow-2xl font-sans tracking-wide text-center w-48 pointer-events-none"
                >
                  Gateway locked. Resolve prior fellowships to establish link.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      {/* Traveler Capsule Wrapper */}
      <motion.div
        animate={getExplorerCoords()}
        transition={{
          type: "spring",
          stiffness: 95,
          damping: 22,
          mass: 1.1,
        }}
        style={{
          position: "absolute",
          transform: "translate(-50%, -50%)",
        }}
        className="z-30 pointer-events-none"
      >
        <Explorer state={explorerState} backpackColor={getBackpackColor()} />
      </motion.div>

      {/* Premium subtle bottom telemetry bar */}
      <div className="absolute left-6 bottom-4 flex items-center gap-2.5 font-mono text-[9px] text-slate-400 bg-[#090b14]/80 border border-slate-800 px-3 py-1.5 rounded-lg shadow-xl backdrop-blur-md">
        <Compass className="w-3.5 h-3.5 text-indigo-400 animate-spin-slow" />
        <span className="text-slate-500">//</span>
        <span>SYSTEM COORDINATE</span>
        <span className="text-indigo-400">88.42.01</span>
        <span className="text-slate-500">//</span>
        <span>STATUS</span>
        <span className="text-emerald-400 font-bold uppercase animate-pulse">{explorerState === "walking" ? "TRANSIT" : "STABLE"}</span>
      </div>
    </div>
  );
}

