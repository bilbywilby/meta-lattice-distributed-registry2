import { useEffect, useState, useCallback } from 'react';
import { db, pruneOldReports } from '@/lib/db';
import { useSentinelStore } from '@/store/use-sentinel-store';
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  return isOnline;
}
export function useSentinelEngine() {
  const isOnline = useOnlineStatus();
  const addLog = useSentinelStore(s => s.addLog);
  const [isSyncing, setIsSyncing] = useState(false);
  const processOutbox = useCallback(async () => {
    if (!isOnline || isSyncing) return;
    const entries = await db.outbox.limit(5).toArray();
    if (entries.length === 0) return;
    setIsSyncing(true);
    addLog(`Initiating Municipal Proxy sync for ${entries.length} packets...`);
    for (const entry of entries) {
      try {
        // Mock 800ms transmission delay
        await new Promise(r => setTimeout(r, 800));
        // Update report status to 'sent'
        await db.reports.update(entry.payload.id, { status: 'sent' });
        await db.outbox.delete(entry.id);
        addLog(`Packet ${entry.id.substring(0, 8)} transmitted successfully.`);
      } catch (err) {
        const nextRetry = entry.retryCount + 1;
        if (nextRetry >= 5) {
          await db.reports.update(entry.payload.id, { status: 'failed' });
          await db.outbox.delete(entry.id);
          addLog(`CRITICAL: Packet ${entry.id.substring(0, 8)} dropped after 5 attempts.`);
        } else {
          await db.outbox.update(entry.id, { 
            retryCount: nextRetry, 
            lastAttempt: Date.now() 
          });
        }
      }
    }
    setIsSyncing(false);
  }, [isOnline, isSyncing, addLog]);
  useEffect(() => {
    const syncInterval = setInterval(processOutbox, 5000);
    const pruneInterval = setInterval(pruneOldReports, 60000);
    return () => {
      clearInterval(syncInterval);
      clearInterval(pruneInterval);
    };
  }, [processOutbox]);
  return { isSyncing, isOnline };
}