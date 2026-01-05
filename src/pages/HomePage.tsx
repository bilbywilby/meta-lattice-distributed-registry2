import React, { useEffect, useState } from 'react';
import { db } from '@/lib/db';
import { generateSentinelIdentity } from '@/lib/crypto';
import { useSentinelStore } from '@/store/use-sentinel-store';
import { SentinelLayout } from '@/components/layout/SentinelLayout';
import { SentinelInput, RegionalFeed, SystemSpecs } from '@/components/SentinelModules';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Fingerprint, Activity } from 'lucide-react';
export function HomePage() {
  const isInitialized = useSentinelStore(s => s.isInitialized);
  const setInitialized = useSentinelStore(s => s.setInitialized);
  const setIdentity = useSentinelStore(s => s.setIdentity);
  const activeIdentity = useSentinelStore(s => s.activeIdentity);
  const currentView = useSentinelStore(s => s.currentView);
  const [isBooting, setIsBooting] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootStep, setBootStep] = useState('Initializing Kernel...');
  useEffect(() => {
    async function checkAuth() {
      const identity = await db.identity.toCollection().first();
      if (identity) {
        setIdentity(identity);
        setInitialized(true);
      }
    }
    checkAuth();
  }, [setIdentity, setInitialized]);
  const handleBoot = async () => {
    setIsBooting(true);
    const steps = [
      { p: 10, m: "Loading Cryptographic Drivers..." },
      { p: 30, m: "Generating Non-Exportable ECDSA Keypair..." },
      { p: 60, m: "Computing Node Fingerprint..." },
      { p: 85, m: "Finalizing Privacy Mesh..." },
      { p: 100, m: "Ready." }
    ];
    for (const step of steps) {
      setBootStep(step.m);
      setBootProgress(step.p);
      await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
    }
    const newIdentity = await generateSentinelIdentity();
    await db.identity.add(newIdentity);
    setIdentity(newIdentity);
    setInitialized(true);
    setIsBooting(false);
  };
  if (!isInitialized && !isBooting) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.05)_0%,transparent_70%)]" />
        <div className="z-10 text-center space-y-8 max-w-md w-full">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8 text-neon-cyan animate-pulse" />
            </div>
            <h1 className="text-4xl font-mono font-black text-white tracking-tighter">LV_HUB SENTINEL</h1>
            <p className="text-slate-500 font-mono text-xs uppercase tracking-widest leading-relaxed">
              Decentralized Privacy OS for the Lehigh Valley Mesh
            </p>
          </div>
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-xl space-y-6">
            <div className="text-left space-y-3">
              <p className="text-[10px] font-mono text-slate-400 flex items-center gap-2">
                <Fingerprint className="w-3 h-3" /> Zero-Knowledge Architecture
              </p>
              <p className="text-[10px] font-mono text-slate-400 flex items-center gap-2">
                <Activity className="w-3 h-3" /> Offline-First Synchronous Relay
              </p>
            </div>
            <button 
              onClick={handleBoot}
              className="w-full bg-neon-cyan text-black py-4 font-mono font-bold uppercase tracking-[0.2em] hover:bg-white transition-all transform hover:scale-[1.02]"
            >
              Initialize Node
            </button>
          </div>
        </div>
      </div>
    );
  }
  if (isBooting) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 space-y-12">
        <div className="w-full max-w-md space-y-4">
          <div className="flex justify-between font-mono text-[10px] text-neon-cyan tracking-widest uppercase mb-1">
            <span>{bootStep}</span>
            <span>{bootProgress}%</span>
          </div>
          <div className="h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <motion.div 
              className="h-full bg-neon-cyan shadow-[0_0_10px_rgba(0,243,255,0.8)]"
              initial={{ width: 0 }}
              animate={{ width: `${bootProgress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex justify-between font-mono text-[8px] text-slate-600 uppercase">
            <span>Kernel Rev: 3.4.0-sentinel</span>
            <span>Entropy: 99.8%</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <SentinelLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {currentView === 'input' && <SentinelInput />}
          {currentView === 'feed' && <RegionalFeed />}
          {currentView === 'system' && <SystemSpecs />}
        </motion.div>
      </AnimatePresence>
    </SentinelLayout>
  );
}