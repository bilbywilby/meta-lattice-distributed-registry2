import React, { useState } from 'react';
import { useValleyStore } from '@/store/use-valley-store';
import { ZIP_DATA, DEFAULT_ZONE } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ValleyLayout } from '@/components/layout/ValleyLayout';
import { IntelHub, TheLoop, LocalPerks } from '@/components/ValleyModules';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Radio, MessageSquare, Gift, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function HomePage() {
  const activeZone = useValleyStore((s) => s.activeZone);
  const setZone = useValleyStore((s) => s.setZone);
  const [zipInput, setZipInput] = useState('');
  const [error, setError] = useState('');
  const handleConnect = () => {
    if (zipInput.length !== 5) {
      setError('Neural Link requires 5-digit ZIP.');
      return;
    }
    const zone = ZIP_DATA[zipInput] || { ...DEFAULT_ZONE, zip: zipInput };
    setZone(zone);
  };
  if (!activeZone) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 pointer-events-none bg-[length:100%_2px,3px_100%]" />
        <div className="absolute inset-0 animate-scanline bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent h-1/2 w-full z-0 opacity-20" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-20 w-full max-w-md text-center space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-5xl font-mono font-black text-white tracking-tighter">
              THE <span className="text-neon-cyan">VALLEY</span> HUB
            </h1>
            <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Establish Neural Link</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl backdrop-blur-xl shadow-2xl relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
            <div className="relative space-y-4">
              <Input
                type="text"
                maxLength={5}
                placeholder="ENTER ZIP CODE..."
                value={zipInput}
                onChange={(e) => {
                  setZipInput(e.target.value.replace(/\D/g, ''));
                  setError('');
                }}
                className="bg-black/50 border-slate-700 text-center text-2xl font-mono h-16 tracking-[1em] text-neon-cyan placeholder:text-slate-700 focus-visible:ring-neon-cyan"
              />
              {error && <p className="text-red-500 text-xs font-mono">{error}</p>}
              <Button 
                onClick={handleConnect}
                className="w-full h-12 bg-neon-cyan text-black hover:bg-white font-bold text-lg transition-all"
              >
                CONNECT
              </Button>
            </div>
          </div>
          <div className="flex justify-center gap-4 text-slate-600 font-mono text-[10px] uppercase">
            <span>Bethlehem: 18015</span>
            <span>Allentown: 18101</span>
            <span>Easton: 18042</span>
          </div>
        </motion.div>
      </div>
    );
  }
  return (
    <ValleyLayout>
      <Tabs defaultValue="intel" className="w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <div className="w-1.5 h-6 bg-neon-cyan animate-pulse" />
            Command Center
          </h2>
          <TabsList className="bg-slate-900 border border-slate-800">
            <TabsTrigger value="intel" className="data-[state=active]:bg-neon-cyan data-[state=active]:text-black">
              <Radio className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">Intel</span>
            </TabsTrigger>
            <TabsTrigger value="loop" className="data-[state=active]:bg-neon-cyan data-[state=active]:text-black">
              <MessageSquare className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">The Loop</span>
            </TabsTrigger>
            <TabsTrigger value="perks" className="data-[state=active]:bg-neon-cyan data-[state=active]:text-black">
              <Gift className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">Perks</span>
            </TabsTrigger>
          </TabsList>
        </div>
        <AnimatePresence mode="wait">
          <TabsContent value="intel">
            <IntelHub />
          </TabsContent>
          <TabsContent value="loop">
            <TheLoop />
          </TabsContent>
          <TabsContent value="perks">
            <LocalPerks />
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </ValleyLayout>
  );
}