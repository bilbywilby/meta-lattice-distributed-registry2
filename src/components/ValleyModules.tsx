import React, { useState } from 'react';
import { useValleyStore } from '@/store/use-valley-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';
import { Tag, MapPin, Send, Gift, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import type { IntelItem, SocialPost, Perk, CreatePostRequest } from '@shared/types';
export function IntelHub() {
  const activeZoneId = useValleyStore((s) => s.activeZone?.id);
  const { data, isLoading } = useQuery({
    queryKey: ['intel'],
    queryFn: () => api<{ items: IntelItem[] }>('/api/intel'),
  });
  const intel = data?.items.filter(item => item.zoneId === 'lv-global' || item.zoneId === activeZoneId) || [];
  if (isLoading) return <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
    {[1, 2, 3].map(i => <div key={i} className="h-48 bg-slate-900/50 rounded-xl" />)}
  </div>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {intel.map((item, idx) => (
        <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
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
  const queryClient = useQueryClient();
  const activeZoneCity = useValleyStore((s) => s.activeZone?.city);
  const addLog = useValleyStore((s) => s.addLog);
  const addPoints = useValleyStore((s) => s.addPoints);
  const { data: postData } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api<{ items: SocialPost[] }>('/api/posts'),
  });
  const mutation = useMutation({
    mutationFn: (newPost: CreatePostRequest) => api<SocialPost>('/api/posts', {
      method: 'POST',
      body: JSON.stringify(newPost)
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      addPoints(5);
      addLog('SOCIAL', 'Intel broadcast shared. +5 Power.');
      toast.success('Broadcast transmitted.');
      setContent('');
    }
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    mutation.mutate({ content, location: activeZoneCity || 'Unknown', isLocal: true });
  };
  const posts = postData?.items || [];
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
                <MapPin className="w-3 h-3" /> {activeZoneCity || 'OPERATOR'}
              </div>
              <Button type="submit" size="sm" className="bg-neon-cyan text-black font-bold" disabled={mutation.isPending}>
                <Send className="w-4 h-4 mr-2" /> {mutation.isPending ? 'SENDING...' : 'SEND'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-4">
        {posts.map((post) => (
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
        ))}
      </div>
    </div>
  );
}
export function LocalPerks() {
  const activeZoneId = useValleyStore((s) => s.activeZone?.id);
  const activeZoneCity = useValleyStore((s) => s.activeZone?.city);
  const points = useValleyStore((s) => s.points);
  const redeemPerkPoints = useValleyStore((s) => s.redeemPerk);
  const { data } = useQuery({
    queryKey: ['perks'],
    queryFn: () => api<{ items: Perk[] }>('/api/perks'),
  });
  const perks = data?.items.filter(p => p.zoneId === activeZoneId) || [];
  const handleRedeem = (perk: Perk) => {
    const success = redeemPerkPoints(perk.cost, perk.vendor);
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
          Scanning for local vendors in {activeZoneCity || 'Zone'}...
        </div>
      )}
    </div>
  );
}