import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { db } from '@/lib/db';
import { jitterLocation } from '@/lib/crypto';
import { useSentinelStore } from '@/store/use-sentinel-store';
import { api } from '@/lib/api-client';
import {
  ShieldCheck, Send, MapPin, RefreshCw, Database, Terminal, 
  Trash2, Lock, Cpu, Eye, EyeOff, Activity, Fingerprint, Ghost
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { SentinelReport } from '@shared/types';
const reportSchema = z.object({
  title: z.string().min(3, "Header too short"),
  body: z.string().min(10, "Payload requires more entropy"),
  location: z.string().min(3, "Proximity anchor missing"),
});
export function SentinelInput() {
  const addLog = useSentinelStore(s => s.addLog);
  const [signalStability, setSignalStability] = useState(0.9);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(reportSchema)
  });
  useEffect(() => {
    const interval = setInterval(() => {
      const jitter = Math.sin(Date.now() / 1500) * 0.1;
      setSignalStability(Math.max(0.4, Math.min(1.0, 0.9 + jitter)));
    }, 100);
    return () => clearInterval(interval);
  }, []);
  const onSubmit = async (data: any) => {
    const id = uuidv4();
    const report: SentinelReport = {
      id,
      createdAt: Date.now(),
      status: 'queued',
      title: data.title,
      body: data.body,
      tags: ['SIGNAL'],
      locationHash: jitterLocation(data.location),
      retryCount: 0,
    };
    // Optimistic Update
    await db.reports.add(report);
    await db.outbox.add({
      id: uuidv4(),
      opType: 'create',
      payload: report,
      retryCount: 0,
      lastAttempt: Date.now()
    });
    addLog(`Broadcaster: Signal ${id.substring(0, 8)} successfully queued in regional outbox.`);
    reset();
  };
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8"
    >
      <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-md shadow-glow shadow-neon-cyan/5">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-800/50 pb-6">
          <CardTitle className="text-neon-cyan font-mono flex items-center gap-3 tracking-widest text-sm font-black">
            <Send className="w-4 h-4" /> TRANSMISSION_UPLINK
          </CardTitle>
          <div className="flex flex-col items-end gap-1.5">
            <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">Signal Gain</span>
            <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
              <motion.div
                className="h-full bg-neon-cyan shadow-glow"
                animate={{ width: `${signalStability * 100}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold">Message Header</label>
              <Input {...register('title')} placeholder="SIGNAL_TITLE.DAT" className="bg-black/60 border-slate-700 font-mono text-neon-cyan placeholder:text-slate-800 h-10 min-h-[44px]" />
              {errors.title && <p className="text-red-500 text-[9px] font-mono">{(errors.title as any).message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold">Data Core</label>
              <Textarea {...register('body')} placeholder="INTEL_STREAM_ENCODED..." className="bg-black/60 border-slate-700 font-mono text-neon-cyan min-h-[140px]" />
              {errors.body && <p className="text-red-500 text-[9px] font-mono">{(errors.body as any).message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold">Grid Coordinates</label>
              <Input {...register('location')} placeholder="BETHLEHEM_S_SIDE_HUB" className="bg-black/60 border-slate-700 font-mono text-neon-cyan h-10 min-h-[44px]" />
              {errors.location && <p className="text-red-500 text-[9px] font-mono">{(errors.location as any).message}</p>}
            </div>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500 font-bold uppercase">
                <Lock className="w-3 h-3 text-neon-lime" />
                <span>End-to-End Encryption</span>
              </div>
              <Button
                type="submit"
                className="w-full sm:w-auto bg-neon-cyan text-black hover:bg-white font-bold px-10 shadow-glow uppercase tracking-widest text-xs h-12 min-h-[44px]"
                disabled={signalStability < 0.5}
              >
                {signalStability < 0.5 ? "RETRYING..." : "INITIATE"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-4">
        <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] px-1 font-black flex items-center gap-2">
          <Activity className="w-3 h-3" /> TRANSMISSION_LOGS
        </h3>
        <ScrollArea className="h-[540px] pr-4">
          <LocalHistory />
        </ScrollArea>
      </div>
    </motion.div>
  );
}
function LocalHistory() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    const fetch = async () => {
      const data = await db.reports.orderBy('createdAt').reverse().toArray();
      if (active) {
        setReports(data);
        setLoading(false);
      }
    };
    fetch();
    const interval = setInterval(fetch, 2000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-20 w-full bg-slate-900/50 rounded-xl" />)}
      </div>
    );
  }
  if (reports.length === 0) {
    return (
      <div className="text-center py-24 border border-dashed border-slate-800 rounded-xl bg-black/10">
        <Ghost className="w-10 h-10 text-slate-800 mx-auto mb-4" />
        <p className="text-[10px] font-mono text-slate-700 uppercase tracking-widest">No Signal Traces Found</p>
      </div>
    );
  }
  return (
    <motion.div 
      initial="hidden" 
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.1 } }
      }}
      className="space-y-4"
    >
      {reports.map((r) => (
        <motion.div key={r.id} variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
          <Card className="bg-slate-900/30 border-slate-800 hover:border-slate-700 transition-all group overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-slate-800 group-hover:bg-neon-cyan transition-colors" />
            <CardContent className="p-4 pl-6">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-xs font-mono text-white truncate max-w-[200px] uppercase font-black">{r.title}</h4>
                <Badge variant="outline" className={cn(
                  "font-mono text-[8px] tracking-widest uppercase py-0 px-2 border-slate-800",
                  r.status === 'sent' ? "text-neon-lime border-neon-lime/30" :
                  r.status === 'queued' ? "text-neon-amber border-neon-amber/30 animate-pulse" :
                  "text-red-500 border-red-500/30"
                )}>
                  {r.status}
                </Badge>
              </div>
              <div className="flex items-center gap-6 text-[9px] font-mono text-slate-500 uppercase tracking-tighter">
                <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-slate-700" /> {r.locationHash}</span>
                <span className="flex items-center gap-1.5"><RefreshCw className="w-3 h-3 text-slate-700" /> {new Date(r.createdAt).toLocaleTimeString()}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
export function RegionalFeed() {
  const setView = useSentinelStore(s => s.setView);
  const [decryptedIds, setDecryptedIds] = useState<Set<string>>(new Set());
  const [decryptingId, setDecryptingId] = useState<string | null>(null);
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['regional-feed'],
    queryFn: () => api<{ items: SentinelReport[]; next: string | null }>('/api/reports/feed'),
    refetchInterval: 30000,
  });
  const handleDecrypt = async (id: string) => {
    setDecryptingId(id);
    await new Promise(r => setTimeout(r, 1200));
    setDecryptedIds(prev => new Set(prev).add(id));
    setDecryptingId(null);
  };
  const reports = data?.items || [];
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <Skeleton key={i} className="h-48 w-full bg-slate-900/50 rounded-xl border border-slate-800" />
        ))}
      </div>
    );
  }
  if (reports.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-32 border border-dashed border-slate-800 rounded-3xl bg-slate-900/20"
      >
        <Activity className="w-16 h-16 text-slate-800 mx-auto mb-6" />
        <p className="text-sm font-mono text-slate-500 uppercase tracking-[0.3em] mb-8 font-black">No Global Signals Detected</p>
        <Button 
          onClick={() => setView('input')}
          className="bg-transparent border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black font-mono tracking-widest uppercase h-12 px-8"
        >
          Initiate First Broadcast
        </Button>
      </motion.div>
    );
  }
  return (
    <motion.div 
      initial="hidden" 
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.1 } }
      }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {reports.map((peer) => {
        const isDecrypted = decryptedIds.has(peer.id);
        return (
          <motion.div key={peer.id} variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}>
            <Card className="bg-slate-900/40 border-slate-800 relative overflow-hidden group shadow-glow shadow-white/0 hover:shadow-neon-cyan/5 transition-all">
              <AnimatePresence>
                {!isDecrypted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-md z-10 flex flex-col items-center justify-center p-6 text-center border border-neon-amber/20"
                  >
                    <Lock className="w-10 h-10 text-neon-amber mb-3" />
                    <p className="text-[10px] font-mono text-neon-amber uppercase tracking-[0.3em] font-black mb-6">Encrypted Signal</p>
                    <Button
                      onClick={() => handleDecrypt(peer.id)}
                      disabled={decryptingId === peer.id}
                      className={cn(
                        "bg-transparent border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black font-mono text-[10px] tracking-widest uppercase h-12 px-8 min-h-[44px]",
                        decryptingId === peer.id && "animate-pulse shadow-glow"
                      )}
                    >
                      {decryptingId === peer.id ? "BRUTE_FORCE..." : "DECRYPT"}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
              <CardHeader className="p-5 border-b border-slate-800/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-mono text-neon-cyan font-black truncate max-w-[120px]">{peer.senderId || 'ANON_NODE'}</span>
                  <span className="text-[9px] font-mono text-slate-700 uppercase font-bold">{new Date(peer.createdAt).toLocaleTimeString()}</span>
                </div>
                <CardTitle className="text-sm font-mono text-white group-hover:text-neon-cyan transition-colors uppercase font-black tracking-tight">
                  {isDecrypted ? peer.title : "**********"}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <p className="text-[11px] font-mono text-slate-400 line-clamp-3 mb-6 leading-relaxed">
                  {isDecrypted ? peer.body : "DATA_STREAM_CORRUPTED: UNABLE TO RENDER ENCRYPTED PAYLOAD AT CURRENT KERNEL LEVEL"}
                </p>
                <div className="flex items-center gap-2">
                  {isDecrypted && peer.tags?.map(tag => (
                    <Badge key={tag} className="bg-slate-800 text-slate-500 border-none text-[8px] font-mono font-bold px-2 py-0 uppercase">
                      {tag}
                    </Badge>
                  ))}
                  {!isDecrypted && <Badge className="bg-slate-800 text-slate-700 border-none text-[8px] font-mono px-2 py-0">UNKNOWN</Badge>}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
export function SystemSpecs() {
  const syncStatus = useSentinelStore(s => s.syncStatus);
  const systemLogs = useSentinelStore(s => s.systemLogs);
  const clearLogs = useSentinelStore(s => s.clearLogs);
  const activeIdentity = useSentinelStore(s => s.activeIdentity);
  const pendingCount = useSentinelStore(s => s.pendingPacketCount);
  const securityMasks = useSentinelStore(s => s.securityMasks);
  const toggleSecurityMask = useSentinelStore(s => s.toggleSecurityMask);
  const isOnline = syncStatus !== 'error';
  const isSyncing = syncStatus === 'syncing';
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBlock label="Link" value={isOnline ? "STABLE" : "FAIL"} sub="TLS 1.3" icon={isOnline ? <Wifi className="text-neon-lime" /> : <WifiOff className="text-red-500" />} />
        <StatBlock label="Queue" value={pendingCount.toString()} sub="Packets" icon={<Database className={pendingCount > 0 ? "text-neon-amber" : "text-slate-600"} />} />
        <StatBlock label="Activity" value={isSyncing ? "BUSY" : "IDLE"} sub="I/O Stream" icon={<RefreshCw className={isSyncing ? "animate-spin text-neon-cyan" : "text-slate-600"} />} />
        <StatBlock label="Node" value={activeIdentity?.id.split('_')[1] || "???"} sub="ECDSA-256" icon={<Fingerprint className="text-slate-600" />} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-black/40 border-slate-800 font-mono shadow-inner">
          <CardHeader className="border-b border-slate-800/50 flex flex-row items-center justify-between py-4 px-5">
            <CardTitle className="text-[10px] text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3 font-black">
              <Terminal className="w-4 h-4 text-neon-cyan" /> KERNEL_LOG.DAT
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={clearLogs} className="h-8 w-8 text-slate-700 hover:text-red-500 transition-colors">
              <Trash2 className="w-3 h-3" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[440px] p-5 bg-black/20">
              {systemLogs.length === 0 ? (
                <div className="text-[10px] text-slate-800 italic uppercase tracking-widest py-4">System buffer empty...</div>
              ) : (
                <div className="space-y-2">
                  {systemLogs.map((log, i) => (
                    <div key={i} className="text-[10px] leading-tight text-slate-400 group flex items-start gap-2">
                      <span className="text-neon-cyan opacity-30 group-hover:opacity-100 transition-opacity">{'>'}</span>
                      <span className="group-hover:text-white transition-colors">{log}</span>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card className="bg-slate-900/40 border-slate-800 shadow-glow shadow-neon-cyan/5">
            <CardHeader className="pb-4">
              <CardTitle className="text-[11px] text-slate-500 uppercase font-black tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Security Ops
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <SecurityToggle label="User-Agent Spoof" active={securityMasks.uaSpoofing} onClick={() => toggleSecurityMask('uaSpoofing')} />
              <SecurityToggle label="IP Mask Chain" active={securityMasks.ipMasking} onClick={() => toggleSecurityMask('ipMasking')} />
              <SecurityToggle label="Anti-Fingerprint" active={securityMasks.antiFingerprint} onClick={() => toggleSecurityMask('antiFingerprint')} />
            </CardContent>
          </Card>
          <div className="p-5 border border-slate-800 rounded-xl bg-black/20 space-y-4">
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 font-black uppercase tracking-widest">
              <span>Entropy Levels</span>
              <span className="text-neon-cyan">99.8%</span>
            </div>
            <div className="grid grid-cols-10 gap-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="h-6 bg-neon-cyan/20 border border-neon-cyan/30 rounded-sm"
                  animate={{ opacity: [0.2, 0.8, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
function StatBlock({ label, value, sub, icon }: any) {
  return (
    <Card className="bg-slate-900/40 border-slate-800 group hover:border-slate-700 transition-all overflow-hidden relative">
      <CardContent className="p-4 flex items-center gap-3 relative z-10">
        <div className="p-2 bg-black/60 rounded-lg border border-slate-800 shrink-0">{icon}</div>
        <div className="min-w-0">
          <div className="text-[8px] font-mono text-slate-500 uppercase font-black tracking-widest truncate">{label}</div>
          <div className="text-base font-mono font-black text-white leading-tight tracking-tighter truncate">{value}</div>
        </div>
      </CardContent>
    </Card>
  );
}
function SecurityToggle({ label, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-3 rounded-lg bg-black/40 border border-slate-800 hover:border-neon-cyan/30 transition-all group min-h-[44px]"
    >
      <div className="flex items-center gap-3">
        <div className={cn("p-1.5 rounded bg-slate-950 border border-slate-800 transition-colors", active ? "text-neon-lime" : "text-slate-700")}>
          {active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        </div>
        <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest text-left">{label}</span>
      </div>
      <Badge className={cn(
        "text-[8px] font-mono font-black tracking-widest border-none transition-all",
        active ? "bg-neon-lime/10 text-neon-lime shadow-[0_0_8px_rgba(0,255,65,0.2)]" : "bg-red-500/10 text-red-500"
      )}>
        {active ? "ON" : "OFF"}
      </Badge>
    </button>
  );
}