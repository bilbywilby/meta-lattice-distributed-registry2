import React from 'react';
import { useValleyStore } from '@/store/use-valley-store';
import { OpsLog } from '@/components/OpsLog';
import { Zap, Terminal, Activity, Wifi } from 'lucide-react';
import { motion } from 'framer-motion';
export function ValleyLayout({ children }: { children: React.ReactNode }) {
  const activeZone = useValleyStore((s) => s.activeZone);
  const points = useValleyStore((s) => s.points);
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-neon-cyan selection:text-black">
      {/* Background FX */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-0 pointer-events-none bg-[length:100%_2px,3px_100%]" />
      <div className="fixed inset-0 bg-slate-950 -z-10" />
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 border border-slate-700 flex items-center justify-center rounded-lg shadow-[0_0_10px_rgba(0,243,255,0.2)]">
              <Activity className="w-6 h-6 text-neon-cyan" />
            </div>
            <div>
              <h1 className="text-sm font-mono font-bold text-white tracking-widest uppercase">
                {activeZone?.city || 'GLOBAL'} NODE
              </h1>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                <span className="text-[10px] font-mono text-slate-500 uppercase">Neural Link Active</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4 px-4 py-1.5 bg-slate-900 border border-slate-800 rounded-full">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-neon-amber" />
                <span className="text-xs font-mono font-bold text-white">{points} POWER</span>
              </div>
              <div className="w-px h-4 bg-slate-800" />
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-neon-cyan" />
                <span className="text-[10px] font-mono text-slate-500 uppercase">{activeZone?.zip}</span>
              </div>
            </div>
            <OpsLog />
          </div>
        </div>
      </header>
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        {children}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 sm:hidden z-50 bg-slate-950 border-t border-slate-800 p-2 flex justify-around backdrop-blur-lg">
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-lg">
          <Zap className="w-4 h-4 text-neon-amber" />
          <span className="text-xs font-mono font-bold text-white">{points}</span>
        </div>
      </footer>
    </div>
  );
}