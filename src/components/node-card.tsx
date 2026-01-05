import React from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Code, Clock, Tag, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { RegistryItem } from '@shared/types';
import { cn } from '@/lib/utils';
interface NodeCardProps {
  item: RegistryItem;
}
export function NodeCard({ item }: NodeCardProps) {
  return (
    <TooltipProvider>
      <Card className="group hover:shadow-lg hover:border-primary/30 transition-all duration-300 overflow-hidden bg-card/50 backdrop-blur-sm">
        <CardHeader className="p-5 pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg leading-none group-hover:text-primary transition-colors">
                {item.name}
              </h3>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                {item.id}
              </p>
            </div>
            <Badge variant="secondary" className="font-mono text-[10px] py-0 px-2 h-5 bg-primary/10 text-primary border-primary/20">
              {item.type}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-5 pt-0 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map(tag => (
              <Badge key={tag} variant="outline" className="text-[10px] font-medium py-0 h-5 bg-background/50">
                <Tag className="w-2 h-2 mr-1 opacity-50" /> {tag}
              </Badge>
            ))}
          </div>
          <div className="rounded-lg bg-muted/40 p-3 text-[11px] font-mono overflow-hidden">
            <div className="flex items-center gap-2 mb-2 text-muted-foreground/70">
              <Code className="w-3 h-3" />
              <span>Metadata Snapshot</span>
            </div>
            <pre className="text-muted-foreground line-clamp-3 whitespace-pre-wrap">
              {JSON.stringify(item.metadata, null, 2)}
            </pre>
          </div>
        </CardContent>
        <CardFooter className="p-5 pt-0 border-t bg-muted/20 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-medium">
            <Clock className="w-3 h-3" />
            <span>{formatDistanceToNow(item.createdAt)} ago</span>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="p-1 hover:bg-muted rounded-md transition-colors">
                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Node Inspector coming soon</p>
            </TooltipContent>
          </Tooltip>
        </CardFooter>
      </Card>
    </TooltipProvider>
  );
}