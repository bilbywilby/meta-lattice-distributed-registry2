import React, { useEffect, useState } from 'react';
import { db } from '@/lib/db';
import { generateSentinelIdentity } from '@/lib/crypto';
import { useSentinelStore } from '@/store/use-sentinel-store';
import { SentinelLayout } from '@/components/layout/SentinelLayout';
import { SentinelInput, RegionalFeed, SystemSpecs } from '@/components/SentinelModules';
import { OnboardingTour } from '@/components/OnboardingTour';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Fingerprint, Activity, Cpu, Database, Network } from 'lucide-react';
export function HomePage() {
  const isInitialized = useSentinelStore(s => s.isInitialized);
  const setInitialized = useSentinelStore(s => s.setInitialized);
  const setIdentity = useSentinelStore(s => s.setIdentity);
  const currentView = useSentinelStore(s => s.currentView);
  const [isBooting, setIsBooting] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootStep, setBootStep] = useState('Initializing Kernel...');
  const [showTour, setShowTour] = useState(false);
  useEffect(() => {
    async function checkAuth() {
      const identity = await db.identity.toCollection().first();
      const tourComplete = localStorage.getItem('SENTINEL_TOUR_COMPLETE');
      if (identity) {
        setIdentity(identity);
        setInitialized(true);
        if (!tourComplete) setShowTour(true);
      }
    }
    checkAuth();
  }, [setIdentity, setInitialized]);
  const handleBoot = async () => {
    setIsBooting(true);
    const steps = [
      { p: 10, m: "Loading Cryptographic Drivers..." },
      { p: 25, m: "Calibrating Entropy Source..." },
      { p: 45, m: "Generating Non-Exportable ECDSA Keypair..." },
      { p: 60, m: "Bridging Regional Mesh Relays..." },
      { p: 80, m: "Computing Node Fingerprint..." },
      { p: 95, m: "Finalizing Privacy Filters..." },
      { p: 100, m: "Ready." }
    ];
    for (const step of steps) {
      setBootStep(step.m);
      setBootProgress(step.p);
      await new Promise(r => setTimeout(r, 400 + Math.random() * 600));
    }
    const newIdentity = await generateSentinelIdentity();
    await db.identity.add(newIdentity);
    setIdentity(newIdentity);
    setInitialized(true);
    setIsBooting(false);
    setShowTour(true);
  };
  if (!isInitialized && !isBooting) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.05)_0%,transparent_70%)]" />
        <div className="z-10 text-center space-y-8 max-w-md w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="w-20 h-20 bg-neon-cyan/10 border border-neon-cyan/30 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-glow shadow-neon-cyan/20">
              <ShieldCheck className="w-10 h-10 text-neon-cyan animate-pulse" />
            </div>
            <h1 className="text-5xl font-mono font-black text-white tracking-tighter">SENTINEL_OS</h1>
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em] leading-relaxed max-w-[280px] mx-auto">
              Decentralized Privacy Layer for the LV_HUB Mesh
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl backdrop-blur-xl space-y-6 shadow-2xl"
          >
            <div className="grid grid-cols-3 gap-4 pb-4">
              <InitIcon icon={Fingerprint} label="IDENTITY" />
              <InitIcon icon={Network} label="MESH" />
              <InitIcon icon={Cpu} label="KERNEL" />
            </div>
            <button
              onClick={handleBoot}
              className="w-full bg-neon-cyan text-black py-5 rounded-2xl font-mono font-black uppercase tracking-[0.2em] hover:bg-white transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Initialize Node
            </button>
          </motion.div>
        </div>
      </div>
    );
  }
  if (isBooting) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-8 space-y-12">
        <div className="w-full max-w-md space-y-6">
          <div className="flex justify-between font-mono text-[10px] text-neon-cyan tracking-widest uppercase mb-1 font-black">
            <span className="animate-pulse">{bootStep}</span>
            <span>{bootProgress}%</span>
          </div>
          <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800 shadow-inner">
            <motion.div
              className="h-full bg-neon-cyan shadow-glow"
              initial={{ width: 0 }}
              animate={{ width: `${bootProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between font-mono text-[8px] text-slate-600 uppercase tracking-widest">
            <span>Kernel Ver: 4.2.0-sentinel</span>
            <span>Entropy Pool: Stable</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <>
      <AnimatePresence>
        {showTour && <OnboardingTour onComplete={() => setShowTour(false)} />}
      </AnimatePresence>
      <SentinelLayout>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.15 }}
          >
            {currentView === 'input' && <SentinelInput />}
            {currentView === 'feed' && <RegionalFeed />}
            {currentView === 'system' && <SystemSpecs />}
          </motion.div>
        </AnimatePresence>
      </SentinelLayout>
    </>
  );
}
function InitIcon({ icon: Icon, label }: any) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="p-3 bg-black/40 rounded-xl border border-slate-800">
        <Icon className="w-4 h-4 text-slate-500" />
      </div>
      <span className="text-[8px] font-mono text-slate-600 font-black tracking-widest">{label}</span>
    </div>
  );
}