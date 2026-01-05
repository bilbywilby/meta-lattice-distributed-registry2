import React, { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import { useSentinelStore } from '@/store/use-sentinel-store';
import { useSentinelEngine } from '@/hooks/use-sentinel-engine';
import { OpsLog } from '@/components/OpsLog';
import { NeuralTicker } from '@/components/NeuralTicker';
import {
  Wifi, WifiOff, RefreshCw, Database, LayoutGrid, Settings, Menu, X, Clock, Trash2, ShieldAlert
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from '@/lib/utils';
export function SentinelLayout({ children }: { children: React.ReactNode }) {
  const currentView = useSentinelStore(s => s.currentView);
  const setView = useSentinelStore(s => s.setView);
  const activeIdentity = useSentinelStore(s => s.activeIdentity);
  const pendingCount = useSentinelStore(s => s.pendingPacketCount);
  const resetSystem = useSentinelStore(s => s.resetSystem);
  const { isOnline } = useSentinelEngine();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const views: ('input' | 'feed' | 'system')[] = ['input', 'feed', 'system'];
  const handlers = useSwipeable({
    onSwipedLeft: () => {
      const idx = views.indexOf(currentView);
      if (idx < views.length - 1) setView(views[idx + 1]);
    },
    onSwipedRight: () => {
      const idx = views.indexOf(currentView);
      if (idx > 0) setView(views[idx - 1]);
    },
    preventScrollOnSwipe: true,
    trackMouse: false
  });
  const NavItem = ({ view, icon: Icon, label }: any) => (
    <button
      onClick={() => { setView(view); setMobileMenuOpen(false); }}
      className={cn(
        "flex items-center gap-3 px-4 py-4 md:py-3 font-mono text-[10px] uppercase tracking-widest transition-all w-full text-left touch-none min-h-[48px]",
        currentView === view
          ? "bg-neon-cyan/10 text-neon-cyan border-r-2 border-neon-cyan md:border-r-2"
          : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
      )}
    >
      <Icon className="w-5 h-5 md:w-4 md:h-4" />
      <span className="hidden sm:inline md:inline">{label}</span>
    </button>
  );
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-neon-cyan selection:text-black overflow-hidden relative font-mono select-none" {...handlers}>
      {/* Visual FX Layer */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] z-[100] pointer-events-none bg-[length:100%_2px,3px_100%]" />
      <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-[60] px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden text-slate-400 min-h-[44px] min-w-[44px]" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-neon-cyan shadow-glow" />
            <h1 className="font-mono font-black text-lg tracking-tighter text-white">SENTINEL_OS</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <SystemClock />
          <OpsLog />
        </div>
      </header>
      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex w-64 border-r border-slate-800 flex-col bg-slate-950/50 backdrop-blur-sm z-30">
          <div className="p-4 text-[10px] text-slate-600 uppercase tracking-[0.2em] border-b border-slate-900 font-bold">Protocol Menu</div>
          <NavItem view="input" icon={LayoutGrid} label="Broadcast Node" />
          <NavItem view="feed" icon={Database} label="Regional Relay" />
          <NavItem view="system" icon={Settings} label="Kernel Diagnostics" />
          <div className="mt-auto p-4 space-y-6 border-t border-slate-900 bg-black/20">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[9px] text-slate-500 uppercase font-bold tracking-widest">
                <span>Packet Queue</span>
                <span className={pendingCount > 0 ? "text-neon-amber" : "text-neon-lime"}>{pendingCount}</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={cn("h-full transition-all duration-500", pendingCount > 0 ? "bg-neon-amber" : "bg-neon-lime")}
                  style={{ width: `${Math.min(100, (pendingCount / 20) * 100)}%` }}
                />
              </div>
            </div>
            <WipeButton resetSystem={resetSystem} />
          </div>
        </aside>
        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[110] bg-slate-950/95 backdrop-blur-xl p-6 flex flex-col gap-8 md:hidden">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div className="font-mono font-bold text-neon-cyan tracking-widest flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" /> KERNEL_ROOT
              </div>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)} className="text-slate-400 min-h-[44px] min-w-[44px]"><X className="w-7 h-7" /></Button>
            </div>
            <div className="flex flex-col gap-2">
              <NavItem view="input" icon={LayoutGrid} label="Broadcast Node" />
              <NavItem view="feed" icon={Database} label="Regional Relay" />
              <NavItem view="system" icon={Settings} label="Kernel Diagnostics" />
            </div>
            <div className="mt-auto pt-6 border-t border-slate-900">
               <WipeButton resetSystem={resetSystem} />
            </div>
          </div>
        )}
        <main className="flex-1 overflow-y-auto custom-scrollbar relative z-20 pb-20 md:pb-0">
          <NeuralTicker />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-6 md:py-10">
              {children}
            </div>
          </div>
        </main>
      </div>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-950/90 backdrop-blur-md border-t border-slate-800 z-[80] flex items-center justify-around px-2">
        <MobileTab active={currentView === 'input'} onClick={() => setView('input')} icon={LayoutGrid} />
        <MobileTab active={currentView === 'feed'} onClick={() => setView('feed')} icon={Database} />
        <MobileTab active={currentView === 'system'} onClick={() => setView('system')} icon={Settings} />
      </nav>
    </div>
  );
}
function MobileTab({ active, onClick, icon: Icon }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 w-full h-full transition-all touch-none min-h-[44px]",
        active ? "text-neon-cyan" : "text-slate-600"
      )}
    >
      <Icon className={cn("w-6 h-6 transition-transform", active && "scale-110 shadow-glow")} />
      <div className={cn("w-1 h-1 rounded-full transition-all", active ? "bg-neon-cyan scale-100" : "bg-transparent scale-0")} />
    </button>
  );
}
function WipeButton({ resetSystem }: { resetSystem: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" className="w-full border-red-900/50 text-red-500 hover:bg-red-500 hover:text-white text-[9px] uppercase tracking-widest h-10 bg-red-950/10 min-h-[44px]">
          <Trash2 className="w-4 h-4 mr-2" /> Wipe Neural Link
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-slate-950 border-red-900 text-white font-mono">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-red-500">
            <ShieldAlert className="w-5 h-5" /> CRITICAL_ACTION
          </AlertDialogTitle>
          <AlertDialogDescription className="text-slate-400 text-xs leading-relaxed">
            System wipe permanently deletes your ECDSA identity and local history. 
            This action is final.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="bg-slate-900 border-slate-800 text-slate-300">Abort</AlertDialogCancel>
          <AlertDialogAction onClick={resetSystem} className="bg-red-600 hover:bg-red-700 text-white">Execute</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
function SystemClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded font-mono text-[10px] text-slate-400 shadow-inner h-8">
      <Clock className="w-3 h-3 text-neon-cyan" />
      <span>{time.toLocaleTimeString('en-GB', { hour12: false })}</span>
    </div>
  );
}