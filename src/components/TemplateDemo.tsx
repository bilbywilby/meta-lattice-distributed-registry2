import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';
/**
 * Sentinel Environment Test Utility
 * Minimalist component to verify environment variables and basic styling.
 */
export function TemplateDemo() {
  return (
    <div className="space-y-6">
      <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-neon-cyan font-mono text-sm flex items-center gap-2">
            <Cpu className="w-4 h-4" /> ENVIRONMENT_TEST_READY
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-black/40 border border-slate-800 rounded">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Runtime Integrity</span>
            <Badge className="bg-neon-lime/10 text-neon-lime border-neon-lime/20 font-mono text-[8px]">ACTIVE</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-black/40 border border-slate-800 rounded">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Mesh Protocol</span>
            <div className="flex items-center gap-2 text-white font-mono text-[10px]">
              <Zap className="w-3 h-3 text-neon-amber" /> ECDSA-P256
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-black/40 border border-slate-800 rounded">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Security Layer</span>
            <div className="flex items-center gap-2 text-white font-mono text-[10px]">
              <ShieldCheck className="w-3 h-3 text-neon-cyan" /> ZERO_TRUST
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}