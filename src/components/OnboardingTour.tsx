import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Fingerprint, Lock, Database, ShieldCheck, ArrowRight } from 'lucide-react';
const TOUR_STEPS = [
  {
    title: "NEURAL_IDENTITY",
    description: "Your node identity is derived from an ECDSA P-256 keypair generated locally. It is non-exportable and never leaves your device's secure enclave.",
    icon: <Fingerprint className="w-12 h-12 text-neon-cyan" />,
    label: "Step 01 / Cryptography"
  },
  {
    title: "PRIVACY_MESH",
    description: "Every signal you broadcast is anchored to a jittered location hash. This provides high-fidelity regional context while maintaining a 500m privacy radius.",
    icon: <Lock className="w-12 h-12 text-neon-magenta" />,
    label: "Step 02 / Anonymity"
  },
  {
    title: "MESH_ARCH",
    description: "Signals bridge from your Regional Relay to the Global Uplink. Our distributed registry ensures consistent data across the entire Lehigh Valley mesh.",
    icon: <Database className="w-12 h-12 text-neon-lime" />,
    label: "Step 03 / Infrastructure"
  }
];
export function OnboardingTour({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const nextStep = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      localStorage.setItem('SENTINEL_TOUR_COMPLETE', 'true');
      onComplete();
    }
  };
  return (
    <div className="fixed inset-0 z-[200] bg-slate-950/80 backdrop-blur-2xl flex items-center justify-center p-6">
      <div className="max-w-md w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
          >
            <Card className="bg-slate-900 border-slate-800 shadow-glow shadow-neon-cyan/10 overflow-hidden">
              <div className="h-2 bg-slate-800 w-full overflow-hidden">
                <motion.div 
                  className="h-full bg-neon-cyan" 
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / TOUR_STEPS.length) * 100}%` }}
                />
              </div>
              <CardContent className="p-8 space-y-8">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 shadow-inner">
                    {TOUR_STEPS[currentStep].icon}
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-neon-cyan/50 font-black tracking-[0.4em] uppercase">
                      {TOUR_STEPS[currentStep].label}
                    </span>
                    <h2 className="text-3xl font-mono font-black text-white tracking-tighter">
                      {TOUR_STEPS[currentStep].title}
                    </h2>
                  </div>
                  <p className="text-slate-400 font-mono text-xs leading-relaxed uppercase tracking-wide">
                    {TOUR_STEPS[currentStep].description}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <Button 
                    onClick={nextStep}
                    className="w-full bg-neon-cyan text-black hover:bg-white font-mono font-black uppercase tracking-widest h-14"
                  >
                    {currentStep === TOUR_STEPS.length - 1 ? "INITIALIZE PROTOCOL" : "NEXT_MODULE"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <button 
                    onClick={() => { localStorage.setItem('SENTINEL_TOUR_COMPLETE', 'true'); onComplete(); }}
                    className="text-[10px] font-mono text-slate-600 hover:text-slate-400 uppercase tracking-widest py-2 transition-colors"
                  >
                    Skip System Briefing
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-neon-magenta/5 rounded-full blur-[100px] pointer-events-none" />
      </div>
    </div>
  );
}