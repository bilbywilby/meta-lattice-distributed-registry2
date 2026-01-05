import React, { useState } from 'react';
import { useValleyStore } from '@/store/use-valley-store';
import { INITIAL_INTEL, LOCAL_PERKS } from '@/lib/constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';
import { Radio, Tag, MapPin, Send, Gift, Info } from 'lucide-react';
import { toast } from 'sonner';
export function IntelHub() {
  const activeZone = useValleyStore((s) => s.activeZone);
  const intel = INITIAL_INTEL.filter(item => item.zoneId === 'lv-global' || item.zoneId === activeZone?.id);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {intel.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <Card className="bg-slate-900/50 border-slate-800 hover:border-neon-cyan/50 transition-all group overflow-hidden">
            <CardHeader className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Badge className={item.category === 'URGENT' ? 'bg-red-500 text-white' : 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/20'}>
                  {item.category}
                </Badge>
                <span className="text-[10px] font-mono text-slate-500 uppercase">{formatDistanceToNow(item.timestamp)} ago</span>
              </div>
              <CardTitle className="text-white text-lg font-mono tracking-tight group-hover:text-neon-cyan transition-colors">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-4">
              <p className="text-slate-400 text-sm leading-relaxed">{item.summary}</p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-mono text-slate-600 flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
export function TheLoop() {
  const [content, setContent] = useState('');
  const activeZone = useValleyStore((s) => s.activeZone);
  const posts = useValleyStore((s) => s.posts);
  const addPost = useValleyStore((s) => s.addPost);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    addPost(content, activeZone?.city || 'Unknown', true);
    setContent('');
    toast.success('Broadcast transmitted.');
  };
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Card className="bg-slate-900/80 border-slate-800 backdrop-blur-xl border-dashed">
        <CardContent className="p-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="BROADCAST INTEL TO THE ZONE..."
              className="w-full bg-black/50 border border-slate-700 rounded-lg p-4 font-mono text-sm text-neon-cyan placeholder:text-slate-700 min-h-[100px] focus:outline-none focus:ring-1 focus:ring-neon-cyan"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase">
                <MapPin className="w-3 h-3" /> {activeZone?.city} // {activeZone?.streets[0]}
              </div>
              <Button type="submit" size="sm" className="bg-neon-cyan text-black font-bold">
                <Send className="w-4 h-4 mr-2" /> SEND
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-slate-800 rounded-2xl">
            <p className="text-slate-600 font-mono text-xs uppercase">No local broadcasts detected</p>
          </div>
        ) : (
          posts.map((post) => (
            <motion.div key={post.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Card className="bg-slate-900/30 border-slate-800">
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-neon-magenta">{post.author}</span>
                    <span className="text-[10px] font-mono text-slate-600 uppercase">{formatDistanceToNow(post.timestamp)} ago</span>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-slate-300 text-sm">{post.content}</p>
                  <div className="mt-4 flex items-center gap-2 text-[10px] font-mono text-slate-500">
                    <MapPin className="w-3 h-3" /> {post.location}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
export function LocalPerks() {
  const activeZone = useValleyStore((s) => s.activeZone);
  const redeemPerk = useValleyStore((s) => s.redeemPerk);
  const points = useValleyStore((s) => s.points);
  const perks = LOCAL_PERKS.filter(p => p.zoneId === activeZone?.id);
  const handleRedeem = (perk: typeof LOCAL_PERKS[0]) => {
    const success = redeemPerk(perk.cost, perk.vendor);
    if (success) {
      toast.success(`Access code sent for ${perk.vendor}`);
    } else {
      toast.error('Insufficient Power. Broadcast more intel.');
    }
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {perks.map((perk) => (
        <Card key={perk.id} className="bg-slate-900 border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-amber/5 -mr-12 -mt-12 rounded-full blur-2xl group-hover:bg-neon-amber/10 transition-all" />
          <CardHeader className="p-4">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="border-neon-amber text-neon-amber font-mono text-[10px]">
                {perk.category}
              </Badge>
              <div className="flex items-center gap-1 text-neon-amber font-mono font-bold">
                <Zap className="w-3 h-3" /> {perk.cost}
              </div>
            </div>
            <CardTitle className="text-white text-lg font-mono mt-2">{perk.vendor}</CardTitle>
            <CardDescription className="text-slate-400">{perk.offer}</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <Button 
              onClick={() => handleRedeem(perk)}
              className="w-full bg-slate-800 hover:bg-neon-amber hover:text-black border border-slate-700 transition-all font-mono text-xs"
              disabled={points < perk.cost}
            >
              <Gift className="w-4 h-4 mr-2" /> REDEEM ACCESS
            </Button>
          </CardContent>
        </Card>
      ))}
      {perks.length === 0 && (
        <div className="col-span-full py-12 text-center text-slate-600 font-mono text-xs uppercase border border-dashed border-slate-800 rounded-2xl">
          Scanning for local vendors in {activeZone?.city}...
        </div>
      )}
    </div>
  );
}