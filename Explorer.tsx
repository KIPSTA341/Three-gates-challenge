import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ExplorerProps {
  state: "idle" | "walking" | "celebrating";
  backpackColor?: string; // We map this to the active gate glow color
  className?: string;
}

export default function Explorer({ state, backpackColor = "#38bdf8", className = "" }: ExplorerProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Determine animations based on active state
  const getBodyAnimation = () => {
    if (state === "celebrating") {
      return {
        y: [0, -45, -5, -40, 0],
        rotateY: [0, 180, 360, 540, 720],
        scale: [1, 1.15, 0.95, 1.05, 1],
      };
    }
    if (state === "walking") {
      // Tilt forward slightly during movement and fast float
      return {
        y: [0, -6, 0, -6, 0],
        rotate: [12, 10, 12, 10, 12],
        scale: [1, 1.02, 0.98, 1.02, 1],
      };
    }
    // Idle state: Elegant slow breathing & hover reaction
    return {
      y: isHovered ? [0, -8, 0] : [0, -4, 0],
      rotate: isHovered ? [-2, 2, -2] : [0, 1, 0],
      scale: isHovered ? 1.06 : 1,
    };
  };

  const getBodyTransition = () => {
    if (state === "celebrating") {
      return {
        duration: 2.2,
        ease: "easeInOut",
        repeat: Infinity,
      };
    }
    if (state === "walking") {
      return {
        duration: 0.8,
        ease: "easeInOut",
        repeat: Infinity,
      };
    }
    // Idle (breathing)
    return {
      duration: 3.5,
      ease: "easeInOut",
      repeat: Infinity,
    };
  };

  return (
    <div
      className={`relative w-20 h-28 select-none flex items-center justify-center ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={getBodyAnimation()}
        transition={getBodyTransition()}
        className="w-full h-full flex flex-col items-center justify-center relative"
      >
        {/* Soft light glow behind the vessel (matching stage) */}
        <motion.div
          animate={{
            scale: isHovered ? [1.1, 1.35, 1.1] : [1, 1.2, 1],
            opacity: isHovered ? [0.4, 0.7, 0.4] : [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-16 h-16 rounded-full blur-xl pointer-events-none"
          style={{ backgroundColor: backpackColor }}
        />

        {/* Hovering Ripple Rings (only visible when celebrating or hovered) */}
        <AnimatePresence>
          {(state === "celebrating" || isHovered) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 0.4, 0], scale: [0.6, 1.6, 2.2] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="absolute w-14 h-14 rounded-full border border-dashed pointer-events-none"
              style={{ borderColor: backpackColor }}
            />
          )}
        </AnimatePresence>

        {/* Main Sleek Geometric Vessel */}
        <div className="relative w-11 h-16 flex flex-col items-center">
          
          {/* Top Pointy Sensor / Transmitter */}
          <div className="w-[3px] h-3 bg-slate-300 rounded-full mb-[-2px] relative z-20 flex items-start justify-center">
            {/* Blinking communication beacon */}
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-white absolute -top-1 shadow-[0_0_8px_#fff]"
            />
          </div>

          {/* Core Body: Polished Minimal Capsule */}
          <div className="relative w-9 h-13 bg-gradient-to-b from-slate-900 via-slate-950 to-[#0e0c1f] rounded-t-full rounded-b-2xl border border-slate-800 shadow-2xl flex flex-col items-center justify-between p-1.5 overflow-hidden">
            {/* Inner futuristic sleek glass window / Visor */}
            <div className="w-6 h-5 rounded-t-full bg-[#03020c] border border-slate-800/80 flex items-center justify-center relative mt-1 overflow-hidden">
              {/* Sleek horizontal scanner glow line representing the eyes */}
              <motion.div
                animate={
                  state === "celebrating"
                    ? { x: ["-120%", "120%"] }
                    : { x: ["-80%", "80%"] }
                }
                transition={{
                  duration: state === "celebrating" ? 0.8 : 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatType: "reverse",
                }}
                className="h-0.5 w-4 rounded-full shadow-[0_0_6px_var(--tw-shadow-color)]"
                style={{
                  backgroundColor: backpackColor,
                  boxShadow: `0 0 8px ${backpackColor}`,
                }}
              />
              {/* Tech data overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
            </div>

            {/* Subtle branding seal (Minimalist Diamond emblem) */}
            <div className="w-2 h-2 rotate-45 border-t border-r border-white/20 mt-1 mb-1" />

            {/* Glowing Engine Vent at bottom */}
            <div className="w-5 h-1 bg-slate-950 rounded-full flex justify-center items-center overflow-hidden">
              <motion.div
                animate={{ scaleX: [1, 1.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-3 h-[2px] rounded-full"
                style={{ backgroundColor: backpackColor }}
              />
            </div>
          </div>

          {/* Elegant Horizontal Orbit Stabilizer (Saturn-like Ring) */}
          <motion.div
            animate={{
              rotate: 360,
              y: [1, -1, 1],
            }}
            transition={{
              rotate: { duration: isHovered || state === "celebrating" ? 2.5 : 8, repeat: Infinity, ease: "linear" },
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute top-7 w-14 h-4 border border-white/10 rounded-full pointer-events-none flex items-center justify-between px-0.5"
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(75deg)",
              boxShadow: `0 0 10px ${backpackColor}20`,
            }}
          >
            {/* Solar nodes on the ring */}
            <div className="w-1.5 h-1.5 rounded-full bg-white border shadow-[0_0_4px_#fff]" style={{ borderColor: backpackColor }} />
            <div className="w-1.5 h-1.5 rounded-full bg-white border shadow-[0_0_4px_#fff]" style={{ borderColor: backpackColor }} />
          </motion.div>

          {/* Gentle thrust plume underneath when traveling/celebrating */}
          <AnimatePresence>
            {(state === "walking" || state === "celebrating") && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0.2 }}
                animate={{ opacity: [0.4, 0.8, 0.4], scaleY: [0.8, 1.4, 0.8] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, repeat: Infinity }}
                className="w-2 h-6 bg-gradient-to-b from-sky-400 via-pink-400 to-transparent blur-[1px] rounded-b-full origin-top mt-[-1px] pointer-events-none"
                style={{
                  background: `linear-gradient(to bottom, ${backpackColor}, transparent)`,
                }}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Hover label */}
        {isHovered && state === "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-6 bg-slate-950/95 border border-slate-800/80 text-[9px] font-mono tracking-widest text-violet-300 px-2 py-0.5 rounded-md shadow-2xl uppercase whitespace-nowrap"
          >
            TRAVELER v2.4
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

