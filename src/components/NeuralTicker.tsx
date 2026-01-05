import React from 'react';
import { motion } from 'framer-motion';
const STATUS_MESSAGES = [
  "BETHLEHEM NODE: ONLINE",
  "PACKET LOSS IN ALLENTOWN: 0.02%",
  "EASTON GRID: STABLE",
  "UPCOMING EVENT: MUSIKFEST NEURAL LINK",
  "VALLEY HUB LATENCY: 14MS",
  "NEW NODES DETECTED IN SOUTH SIDE",
  "POWER GRID: OPTIMIZED",
  "TRAFFIC ALERT: ROUTE 22 CONGESTION"
];
export function NeuralTicker() {
  return (
    <div className="relative w-full overflow-hidden bg-slate-900/50 border-y border-slate-800 py-1.5 mb-8">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[length:100%_3px] pointer-events-none z-10" />
      <motion.div
        className="flex whitespace-nowrap gap-12 items-center"
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {[...STATUS_MESSAGES, ...STATUS_MESSAGES].map((msg, i) => (
          <span 
            key={i} 
            className="text-[10px] font-mono font-bold text-neon-cyan/70 tracking-widest flex items-center gap-4"
          >
            <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-pulse shadow-[0_0_8px_rgba(0,243,255,0.8)]" />
            {msg}
          </span>
        ))}
      </motion.div>
    </div>
  );
}