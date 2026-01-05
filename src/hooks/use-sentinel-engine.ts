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
export function usePeerDiscovery() {
  const addLog = useSentinelStore(s => s.addLog);
  const addDiscoveredPeer = useSentinelStore(s => s.addDiscoveredPeer);
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.85) {
        const id = `NODE_${Math.random().toString(16).substring(2, 8).toUpperCase()}`;
        addDiscoveredPeer({
          id,
          signalStrength: Math.random(),
          lastSeen: Date.now()
        });
        addLog(`Mesh Discovery: Handshake initiated with peer ${id}.`);
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [addLog, addDiscoveredPeer]);
}
export function useSentinelEngine() {
  const isOnline = useOnlineStatus();
  const addLog = useSentinelStore(s => s.addLog);
  const setPendingCount = useSentinelStore(s => s.setPendingCount);
  const [isSyncing, setIsSyncing] = useState(false);
  usePeerDiscovery();
  // Update pending outbox count
  useEffect(() => {
    const updateCount = async () => {
      const count = await db.outbox.count();
      setPendingCount(count);
    };
    updateCount();
    const interval = setInterval(updateCount, 3000);
    return () => clearInterval(interval);
  }, [setPendingCount]);
  const processOutbox = useCallback(async () => {
    if (!isOnline || isSyncing) return;
    const entries = await db.outbox.limit(5).toArray();
    if (entries.length === 0) return;
    setIsSyncing(true);
    addLog(`Initiating Municipal Proxy sync for ${entries.length} packets...`);
    for (const entry of entries) {
      try {
        await new Promise(r => setTimeout(r, 1200)); // Network latency sim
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
    const syncInterval = setInterval(processOutbox, 8000);
    const pruneInterval = setInterval(pruneOldReports, 60000);
    return () => {
      clearInterval(syncInterval);
      clearInterval(pruneInterval);
    };
  }, [processOutbox]);
  return { isSyncing, isOnline };
}