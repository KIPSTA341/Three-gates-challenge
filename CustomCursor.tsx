import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkle } from "../types";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const lastPos = useRef({ x: 0, y: 0 });
  const sparkleIdCounter = useRef(0);

  useEffect(() => {
    // Hide native cursor
    document.documentElement.classList.add("cursor-none-all");

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      setPosition({ x: clientX, y: clientY });

      // Calculate distance moved to spawn sparkles
      const dx = clientX - lastPos.current.x;
      const dy = clientY - lastPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 15) {
        // Spawn small premium sparkle
        const id = sparkleIdCounter.current++;
        const size = Math.random() * 3 + 2; // smaller, more delicate size
        const colors = ["#818cf8", "#f472b6", "#38bdf8", "#34d399", "#fbbf24"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        setSparkles((prev) => [
          ...prev.slice(-12), // keep fewer sparkles to feel extremely light
          {
            id,
            x: clientX + (Math.random() * 8 - 4),
            y: clientY + (Math.random() * 8 - 4),
            size,
            color,
            alpha: 0.8,
          },
        ]);
        lastPos.current = { x: clientX, y: clientY };
      }

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      if (target) {
        const isInteractive =
          target.closest("button") ||
          target.closest("a") ||
          target.closest("input") ||
          target.closest("textarea") ||
          target.closest("[role='button']") ||
          target.closest(".clickable-gate") ||
          target.closest(".interactive-element");
        
        setIsHovering(!!isInteractive);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      document.documentElement.classList.remove("cursor-none-all");
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Soft rotation animation
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.4) % 360);
    }, 16);

    return () => clearInterval(interval);
  }, []);

  // Sparkles lifecycle
  useEffect(() => {
    const handleUpdate = () => {
      setSparkles((prev) =>
        prev
          .map((sp) => ({
            ...sp,
            y: sp.y + 0.3, // slow descent
            alpha: sp.alpha - 0.04, // quicker fade for light trail
            size: Math.max(0, sp.size - 0.08),
          }))
          .filter((sp) => sp.alpha > 0 && sp.size > 0)
      );
    };

    const animFrame = requestAnimationFrame(function loop() {
      handleUpdate();
      requestAnimationFrame(loop);
    });

    return () => cancelAnimationFrame(animFrame);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Sparkles Tail */}
      <AnimatePresence>
        {sparkles.map((sp) => (
          <motion.div
            key={sp.id}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: sp.alpha, scale: 0.3 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              left: sp.x,
              top: sp.y,
              width: sp.size,
              height: sp.size,
              backgroundColor: sp.color,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              boxShadow: `0 0 ${sp.size * 3}px ${sp.color}`,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </AnimatePresence>

      {/* Modern Compact Compass Core */}
      <motion.div
        animate={{
          x: position.x - (isHovering ? 16 : 10),
          y: position.y - (isHovering ? 16 : 10),
          scale: isHovering ? 1.4 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 32, mass: 0.15 }}
        className="relative pointer-events-none"
        style={{
          width: isHovering ? 32 : 20,
          height: isHovering ? 32 : 20,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-violet-300 drop-shadow-[0_0_6px_rgba(167,139,250,0.5)]"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Fine Outer Circle */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="4 8"
            className="opacity-70"
          />
          {/* Internal Crosshairs */}
          <line x1="50" y1="20" x2="50" y2="32" stroke="currentColor" strokeWidth="2" className="opacity-50" />
          <line x1="50" y1="68" x2="50" y2="80" stroke="currentColor" strokeWidth="2" className="opacity-50" />
          <line x1="20" y1="50" x2="32" y2="50" stroke="currentColor" strokeWidth="2" className="opacity-50" />
          <line x1="68" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="2" className="opacity-50" />
          
          {/* Refined Double-ended Needle */}
          <polygon
            points="50,18 56,50 50,82 44,50"
            fill="url(#needleGrad)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          
          <circle cx="50" cy="50" r="5" fill="#f472b6" />

          <defs>
            <linearGradient id="needleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Delicate glowing point in the very center */}
        <div className="absolute inset-0 m-auto w-1 h-1 bg-white rounded-full shadow-[0_0_8px_#fff]" />
      </motion.div>
    </div>
  );
}

