import React, { useState, useEffect } from 'react';
import { useSentinelStore } from '@/store/use-sentinel-store';
import { useSentinelEngine } from '@/hooks/use-sentinel-engine';
import { OpsLog } from '@/components/OpsLog';
import {
  Wifi, WifiOff, RefreshCw, Fingerprint,
  Database, LayoutGrid, Settings, Menu, X, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
export function SentinelLayout({ children }: { children: React.ReactNode }) {
  const currentView = useSentinelStore(s => s.currentView);
  const setView = useSentinelStore(s => s.setView);
  const activeIdentity = useSentinelStore(s => s.activeIdentity);
  const pendingCount = useSentinelStore(s => s.pendingPacketCount);
  const { isOnline, isSyncing } = useSentinelEngine();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const NavItem = ({ view, icon: Icon, label }: any) => (
    <button
      onClick={() => { setView(view); setMobileMenuOpen(false); }}
      className={cn(
        "flex items-center gap-3 px-4 py-3 font-mono text-[10px] uppercase tracking-widest transition-all",
        currentView === view
          ? "bg-neon-cyan/10 text-neon-cyan border-r-2 border-neon-cyan"
          : "text-slate-500 hover:text-slate-300"
      )}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-neon-cyan selection:text-black overflow-hidden relative">
      {/* Visual FX */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] z-50 pointer-events-none bg-[length:100%_2px,3px_100%]" />
      <div className="fixed inset-0 animate-scanline bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent h-1/2 w-full z-40 opacity-10 pointer-events-none" />
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden text-slate-400" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-8 bg-neon-cyan" />
            <h1 className="font-mono font-black text-xl tracking-tighter text-white">SENTINEL_OS</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <SystemClock />
          <div className="hidden sm:flex items-center gap-4 font-mono text-[10px] tracking-widest mr-4">
            <div className="flex items-center gap-2">
              <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse shadow-sm", pendingCount > 0 ? "bg-neon-amber" : "bg-neon-lime")} />
              <Fingerprint className="w-3 h-3 text-slate-500" />
              <span className="text-slate-500">{activeIdentity?.id}</span>
            </div>
            <div className="flex items-center gap-2">
              {isOnline ? <Wifi className="w-3 h-3 text-neon-lime" /> : <WifiOff className="w-3 h-3 text-red-500" />}
              <span className={isOnline ? "text-neon-lime" : "text-red-500"}>{isOnline ? "ENCRYPTED" : "OFFLINE"}</span>
            </div>
            {isSyncing && (
              <div className="flex items-center gap-2 text-neon-amber">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>SYNCING_MUNICIPAL</span>
              </div>
            )}
          </div>
          <OpsLog />
        </div>
      </header>
      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        {/* Sidebar Desktop */}
        <aside className="hidden md:flex w-64 border-r border-slate-800 flex-col bg-slate-950/50">
          <div className="p-4 text-[10px] font-mono text-slate-600 uppercase tracking-widest border-b border-slate-900">Modules</div>
          <NavItem view="input" icon={LayoutGrid} label="Sentinel Input" />
          <NavItem view="feed" icon={Database} label="Regional Feed" />
          <NavItem view="system" icon={Settings} label="System Specs" />
          <div className="mt-auto p-4 space-y-4">
             {pendingCount > 0 && (
              <div className="p-3 bg-neon-amber/5 border border-neon-amber/20 rounded flex items-center justify-between">
                <div className="text-[9px] font-mono text-neon-amber uppercase tracking-tighter">Sync Queue</div>
                <Badge className="bg-neon-amber text-black text-[9px] px-1 h-4">{pendingCount}</Badge>
              </div>
            )}
            <div className="p-3 bg-slate-900/50 border border-slate-800 rounded">
              <div className="text-[9px] font-mono text-slate-500 uppercase mb-2">Neural Utilization</div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-neon-cyan w-[38%]" />
              </div>
            </div>
          </div>
        </aside>
        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[60] bg-slate-950 p-6 flex flex-col gap-8 md:hidden">
            <div className="flex justify-between items-center">
              <div className="font-mono font-bold text-neon-cyan">MENU_ROOT</div>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}><X className="w-6 h-6" /></Button>
            </div>
            <div className="flex flex-col gap-2">
              <NavItem view="input" icon={LayoutGrid} label="Sentinel Input" />
              <NavItem view="feed" icon={Database} label="Regional Feed" />
              <NavItem view="system" icon={Settings} label="System Specs" />
            </div>
          </div>
        )}
        {/* Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-8 md:py-10 lg:py-12">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
function SystemClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded font-mono text-[10px] text-slate-400">
      <Clock className="w-3 h-3 text-neon-cyan" />
      <span>{time.toLocaleTimeString([], { hour12: false })}</span>
    </div>
  );
}