"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  isExiting: boolean;
}

export default function LoadingScreen({ isExiting }: LoadingScreenProps) {
  const [phase, setPhase] = useState<"sad" | "scanning" | "happy">("sad");

  useEffect(() => {
    // Sequence timing:
    // 0.0s: Sad state starts
    // 0.8s: Scan starts
    // 1.8s: Happy skin (100% complete) triggers
    const scanTimer = setTimeout(() => {
      setPhase("scanning");
    }, 800);

    const happyTimer = setTimeout(() => {
      setPhase("happy");
    }, 1800);

    return () => {
      clearTimeout(scanTimer);
      clearTimeout(happyTimer);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 bg-ivory-bg z-[9999] flex flex-col items-center justify-center overflow-hidden"
      animate={
        isExiting
          ? {
              opacity: 0,
              scale: 0.98,
              filter: "blur(8px)",
            }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      transition={{
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1], // easeOutExpo custom curve
      }}
      style={{
        willChange: "transform, opacity, filter",
      }}
    >
      {/* Cinematic Soft White Light Sweep */}
      {isExiting && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-[10000] bg-gradient-to-r from-transparent via-white/50 to-transparent"
          initial={{ skewX: -35, x: "-150%" }}
          animate={{ x: "150%" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: "transform" }}
        />
      )}

      {/* Subtle gold gradient radial blur backdrop */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-accent/5 rounded-full blur-[90px] pointer-events-none"
        animate={
          phase === "happy"
            ? { scale: [1, 1.2, 1.15], opacity: [0.6, 1, 0.9] }
            : { scale: 1, opacity: 0.6 }
        }
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      <div className="relative w-72 h-72 flex items-center justify-center">
        {/* Minimal Vector Face SVG */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full text-charcoal/80 stroke-current fill-none stroke-[1.5]"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C8A96A" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#C8A96A" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#C8A96A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Face Contour Oval */}
          <circle cx="100" cy="100" r="60" className="text-charcoal/10" strokeWidth="1" />

          {/* Left Eye (Serene Closed) */}
          <path d="M 75 92 Q 85 99 95 92" />
          {/* Eyelashes Left */}
          <line x1="80" y1="96" x2="77" y2="101" />
          <line x1="90" y1="96" x2="93" y2="101" />

          {/* Right Eye (Serene Closed) */}
          <path d="M 105 92 Q 115 99 125 92" />
          {/* Eyelashes Right */}
          <line x1="110" y1="96" x2="107" y2="101" />
          <line x1="120" y1="96" x2="123" y2="101" />

          {/* Nose Line */}
          <path d="M 99 105 Q 100 114 105 112" strokeWidth="1.2" />

          {/* Eyebrows (Morphing path via Framer Motion) */}
          <motion.path
            initial={{ d: "M 73,81 Q 83,75 92,82" }} // Sad Left Eyebrow
            animate={{
              d: phase === "happy"
                ? "M 73,79 Q 83,73 92,76" // Happy Left Eyebrow
                : "M 73,81 Q 83,75 92,82"
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
          <motion.path
            initial={{ d: "M 108,82 Q 117,75 127,81" }} // Sad Right Eyebrow
            animate={{
              d: phase === "happy"
                ? "M 108,76 Q 117,73 127,79" // Happy Right Eyebrow
                : "M 108,82 Q 117,75 127,81"
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          {/* Mouth Curve (Morphing path via Framer Motion) */}
          <motion.path
            initial={{ d: "M 88,144 Q 100,132 112,144" }} // Sad mouth
            animate={{
              d: phase === "happy"
                ? "M 88,138 Q 100,150 112,138" // Happy smile mouth
                : "M 88,144 Q 100,132 112,144"
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          {/* Skin Concerns: Blemishes/Redness (Fades out when Happy) */}
          <motion.g
            initial={{ opacity: 0.65 }}
            animate={{ opacity: phase === "happy" ? 0 : 0.65 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            stroke="none"
          >
            <circle cx="68" cy="116" r="3" fill="#E8A6A6" />
            <circle cx="75" cy="123" r="2" fill="#E8A6A6" />
            <circle cx="127" cy="118" r="3.5" fill="#E8A6A6" />
            <circle cx="121" cy="127" r="2.2" fill="#E8A6A6" />
          </motion.g>

          {/* Perfect Skin Glow & Star Sparkles (Fades in when Happy) */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "happy" ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            stroke="none"
          >
            {/* Dewy glow radial gradient circle - Emits warm glow during 0.3s pause */}
            <motion.circle
              cx="100"
              cy="100"
              r="54"
              fill="url(#goldGlow)"
              animate={{
                opacity: phase === "happy" ? [0.4, 0.8, 0.6] : 0,
                scale: phase === "happy" ? [1, 1.15, 1.1] : 1,
              }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />

            {/* Sparkling Star 1 (Left cheek area) */}
            <path d="M 52,65 Q 56,65 56,61 Q 56,65 60,65 Q 56,65 56,69 Q 56,65 52,65" fill="#C8A96A" />
            
            {/* Sparkling Star 2 (Right forehead area) */}
            <path d="M 134,60 Q 137,60 137,57 Q 137,60 140,60 Q 137,60 137,63 Q 137,60 134,60" fill="#C8A96A" />
            
            {/* Sparkling Star 3 (Right cheek glow spot) */}
            <path d="M 136,116 Q 140,116 140,112 Q 140,116 144,116 Q 140,116 140,120 Q 140,116 136,116" fill="#C8A96A" />

            {/* Sparkling Star 4 (Chin glow spot) */}
            <path d="M 64,128 Q 67,128 67,125 Q 67,128 70,128 Q 67,128 67,131 Q 67,128 64,128" fill="#C8A96A" />
          </motion.g>

          {/* Gold Scanning Beam Line */}
          <AnimatePresence>
            {phase === "scanning" && (
              <motion.line
                x1="45"
                y1="60"
                x2="155"
                y2="60"
                stroke="#C8A96A"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ y: 0 }}
                animate={{ y: 80 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0, ease: "easeInOut" }}
                style={{ filter: "drop-shadow(0px 0px 4px #C8A96A)" }}
              />
            )}
          </AnimatePresence>
        </svg>
      </div>

      {/* Elegant loading text status indicator */}
      <div className="space-y-1.5 text-center mt-6">
        <h3 className="font-serif text-charcoal tracking-widest uppercase text-xs">
          Skinspa Korea
        </h3>
        <div className="h-4 flex items-center justify-center">
          <span className="text-[10px] uppercase tracking-[0.25em] text-gold-accent font-semibold">
            {phase === "sad" && "Analyzing Skin Concern..."}
            {phase === "scanning" && "Treating Skin Barrier..."}
            {phase === "happy" && "Perfect Skin Restored"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
