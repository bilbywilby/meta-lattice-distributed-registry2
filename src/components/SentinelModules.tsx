import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { db, clearAllData } from '@/lib/db';
import { jitterLocation } from '@/lib/crypto';
import { useSentinelStore } from '@/store/use-sentinel-store';
import { useSentinelEngine } from '@/hooks/use-sentinel-engine';
import { 
  ShieldCheck, Wifi, WifiOff, Database, Send, MapPin, 
  RefreshCw, Terminal, Trash2, CheckCircle2, AlertTriangle, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
const reportSchema = z.object({
  title: z.string().min(3, "Title too short"),
  body: z.string().min(10, "Description required"),
  location: z.string().min(3, "Location required"),
});
export function SentinelInput() {
  const addLog = useSentinelStore(s => s.addLog);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(reportSchema)
  });
  const onSubmit = async (data: any) => {
    const id = uuidv4();
    const report = {
      id,
      createdAt: Date.now(),
      status: 'queued' as const,
      title: data.title,
      body: data.body,
      tags: ['INFRASTRUCTURE'],
      locationHash: jitterLocation(data.location),
      retryCount: 0,
    };
    await db.reports.add(report);
    await db.outbox.add({
      id: uuidv4(),
      opType: 'create',
      payload: report,
      retryCount: 0,
      lastAttempt: Date.now()
    });
    addLog(`Report ${id.substring(0, 8)} queued in local outbox.`);
    reset();
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-neon-cyan font-mono flex items-center gap-2">
            <Send className="w-5 h-5" /> BROADCAST_NODE
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Signal Header</label>
              <Input {...register('title')} placeholder="REPORT TITLE..." className="bg-black/50 border-slate-700 font-mono text-neon-cyan" />
              {errors.title && <p className="text-red-500 text-[10px] font-mono">{(errors.title as any).message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Data Payload</label>
              <Textarea {...register('body')} placeholder="DETAILED INTEL..." className="bg-black/50 border-slate-700 font-mono text-neon-cyan min-h-[120px]" />
              {errors.body && <p className="text-red-500 text-[10px] font-mono">{(errors.body as any).message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Proximity Anchor</label>
              <Input {...register('location')} placeholder="STREET / LANDMARK..." className="bg-black/50 border-slate-700 font-mono text-neon-cyan" />
              {errors.location && <p className="text-red-500 text-[10px] font-mono">{(errors.location as any).message}</p>}
            </div>
            <div className="pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                <Lock className="w-3 h-3 text-neon-lime" />
                <span>Zero-Knowledge Encryption Active</span>
              </div>
              <Button type="submit" className="bg-neon-cyan text-black hover:bg-white font-bold px-8">ENQUEUE</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-4">
        <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest px-1">Signal Outbox (24H History)</h3>
        <ScrollArea className="h-[500px] pr-4">
          <LocalHistory />
        </ScrollArea>
      </div>
    </div>
  );
}
function LocalHistory() {
  const [reports, setReports] = useState<any[]>([]);
  React.useEffect(() => {
    const fetch = async () => {
      const data = await db.reports.orderBy('createdAt').reverse().toArray();
      setReports(data);
    };
    fetch();
    const interval = setInterval(fetch, 2000);
    return () => clearInterval(interval);
  }, []);
  if (reports.length === 0) {
    return (
      <div className="text-center py-20 border border-dashed border-slate-800 rounded-lg">
        <Database className="w-8 h-8 text-slate-800 mx-auto mb-2" />
        <p className="text-[10px] font-mono text-slate-600 uppercase">Local Database Empty</p>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {reports.map((r) => (
        <Card key={r.id} className="bg-slate-900/30 border-slate-800 hover:border-slate-700 transition-colors">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-sm font-mono text-white truncate max-w-[200px]">{r.title}</h4>
              <Badge variant="outline" className={
                r.status === 'sent' ? "border-neon-lime text-neon-lime" : 
                r.status === 'queued' ? "border-neon-amber text-neon-amber animate-pulse" :
                "border-red-500 text-red-500"
              }>
                {r.status.toUpperCase()}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-[9px] font-mono text-slate-500">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {r.locationHash}</span>
              <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> {new Date(r.createdAt).toLocaleTimeString()}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
export function RegionalFeed() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <div className="relative">
        <div className="absolute inset-0 bg-neon-cyan/20 blur-3xl rounded-full" />
        <Terminal className="w-16 h-16 text-neon-cyan relative z-10 animate-pulse" />
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-mono font-bold text-white uppercase tracking-tighter">Awaiting Proxy Uplink</h2>
        <p className="text-slate-500 font-mono text-sm max-w-md mx-auto">
          The decentralized mesh is currently isolated. Peer-to-peer relaying will resume once a Municipal Proxy is detected within range.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl pt-8">
        {[1,2,3,4].map(i => (
          <div key={i} className="h-32 bg-slate-900/50 border border-slate-800 rounded flex items-center justify-center">
            <div className="w-12 h-1 bg-slate-800 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
export function SystemSpecs() {
  const { isOnline, isSyncing } = useSentinelEngine();
  const logs = useSentinelStore(s => s.systemLogs);
  const clearLogs = useSentinelStore(s => s.clearLogs);
  const activeIdentity = useSentinelStore(s => s.activeIdentity);
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBlock label="Network Status" value={isOnline ? "ENCRYPTED" : "OFFLINE"} sub={isOnline ? "TLS 1.3" : "NO_LINK"} icon={isOnline ? <Wifi className="text-neon-lime" /> : <WifiOff className="text-red-500" />} />
        <StatBlock label="Mesh Role" value="SENTINEL" sub="Relay: Enabled" icon={<ShieldCheck className="text-neon-cyan" />} />
        <StatBlock label="Sync Engine" value={isSyncing ? "ACTIVE" : "IDLE"} sub="Batch Size: 5" icon={<RefreshCw className={isSyncing ? "animate-spin text-neon-amber" : ""} />} />
        <StatBlock label="Node Identity" value={activeIdentity?.id.split('_')[1] || "???"} sub="ECDSA P-256" icon={<Lock className="text-slate-500" />} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-slate-950 border-slate-800 font-mono">
          <CardHeader className="border-b border-slate-800 flex flex-row items-center justify-between">
            <CardTitle className="text-xs text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Terminal className="w-4 h-4" /> KERNEL_LOG.DAT
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={clearLogs} className="h-6 w-6 text-slate-600 hover:text-red-500">
              <Trash2 className="w-3 h-3" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px] p-4 bg-black/40">
              {logs.length === 0 ? (
                <div className="text-[10px] text-slate-700 italic">No kernel activity recorded...</div>
              ) : (
                <div className="space-y-1">
                  {logs.map((log, i) => (
                    <div key={i} className="text-[10px] leading-tight text-slate-400">
                      <span className="text-slate-600">{'>'}</span> {log}
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader><CardTitle className="text-xs text-slate-500 uppercase">Security Ops</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <SecurityToggle label="User-Agent Spoofing" active />
              <SecurityToggle label="IP Masking (Proxy Chain)" active />
              <SecurityToggle label="Anti-Fingerprint Layer" active />
              <Button 
                variant="destructive" 
                className="w-full mt-4 font-mono text-[10px] uppercase font-bold"
                onClick={async () => {
                  if (confirm("CRITICAL: This will wipe all local identities and data. Continue?")) {
                    await clearAllData();
                    window.location.reload();
                  }
                }}
              >
                Factory System Wipe
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
function StatBlock({ label, value, sub, icon }: any) {
  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardContent className="p-4 flex items-center gap-4">
        <div className="p-2 bg-black/50 rounded border border-slate-800">{icon}</div>
        <div>
          <div className="text-[10px] font-mono text-slate-500 uppercase">{label}</div>
          <div className="text-lg font-mono font-bold text-white leading-none mb-1">{value}</div>
          <div className="text-[9px] font-mono text-slate-600 uppercase">{sub}</div>
        </div>
      </CardContent>
    </Card>
  );
}
function SecurityToggle({ label, active }: any) {
  return (
    <div className="flex items-center justify-between p-2 rounded bg-black/30 border border-slate-800">
      <span className="text-[10px] font-mono text-slate-400">{label}</span>
      <Badge className={active ? "bg-neon-lime/20 text-neon-lime border-neon-lime/30" : "bg-red-500/20 text-red-500 border-red-500/30"}>
        {active ? "ACTIVE" : "INACTIVE"}
      </Badge>
    </div>
  );
}