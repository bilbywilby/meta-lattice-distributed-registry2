import React, { useEffect, useRef } from 'react';
import { useValleyStore } from '@/store/use-valley-store';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Terminal, Trash2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
export function OpsLog() {
  const logs = useValleyStore((s) => s.logs);
  const clearLogs = useValleyStore((s) => s.clearLogs);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);
  const getLogColor = (type: string) => {
    switch (type) {
      case 'REWARD': return 'text-neon-amber';
      case 'SOCIAL': return 'text-neon-magenta';
      case 'INTEL': return 'text-neon-cyan';
      case 'ERROR': return 'text-red-500';
      default: return 'text-slate-400';
    }
  };
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="bg-slate-900 border-slate-800 text-slate-400 hover:text-neon-cyan">
          <Terminal className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="bg-slate-950 border-slate-800 w-full sm:max-w-md p-0">
        <SheetHeader className="p-6 border-b border-slate-800 flex-row items-center justify-between">
          <SheetTitle className="text-white font-mono flex items-center gap-2">
            <Terminal className="w-4 h-4 text-neon-cyan" /> OPS_LOG.DAT
          </SheetTitle>
          <Button variant="ghost" size="icon" onClick={clearLogs} className="text-slate-500 hover:text-red-500">
            <Trash2 className="w-4 h-4" />
          </Button>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-80px)] p-6">
          <div className="space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="font-mono text-[11px] leading-tight space-y-1 group">
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                  <span className="uppercase">[{log.type}]</span>
                </div>
                <div className={getLogColor(log.type)}>
                  {'>'} {log.message}
                </div>
                <div className="h-px w-0 group-last:hidden bg-slate-900 group-hover:w-full transition-all duration-500" />
              </div>
            ))}
            {logs.length === 0 && (
              <p className="text-center py-12 text-slate-700 font-mono text-xs uppercase italic">Log Buffer Empty</p>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}