import { useEffect, useState, useCallback } from 'react';
import { db, pruneOldReports } from '@/lib/db';
import { useSentinelStore } from '@/store/use-sentinel-store';
import { api } from '@/lib/api-client';
export function useOnlineStatus() {
  const setIsOnline = useSentinelStore(s => s.setIsOnline);
  const [isOnline, setLocalOnline] = useState(navigator.onLine);
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setLocalOnline(true);
    };
    const handleOffline = () => {
      setIsOnline(false);
      setLocalOnline(false);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setIsOnline]);
  return isOnline;
}
export function usePeerDiscovery() {
  const addLog = useSentinelStore(s => s.addLog);
  const addDiscoveredPeer = useSentinelStore(s => s.addDiscoveredPeer);
  useEffect(() => {
    const interval = setInterval(async () => {
      if (Math.random() > 0.85) {
        const id = `NODE_${Math.random().toString(16).substring(2, 8).toUpperCase()}`;
        const peer = {
          id,
          signalStrength: Math.random(),
          lastSeen: Date.now()
        };
        await db.peers.put(peer);
        addDiscoveredPeer(peer);
        addLog(`Mesh Discovery: Handshake with peer ${id} via regional relay.`);
      }
    }, 20000);
    return () => clearInterval(interval);
  }, [addLog, addDiscoveredPeer]);
}
export function useSentinelEngine() {
  const isOnline = useOnlineStatus();
  const addLog = useSentinelStore(s => s.addLog);
  const setPendingCount = useSentinelStore(s => s.setPendingCount);
  const setSyncStatus = useSentinelStore(s => s.setSyncStatus);
  const syncStatus = useSentinelStore(s => s.syncStatus);
  usePeerDiscovery();
  useEffect(() => {
    const updateCount = async () => {
      const count = await db.outbox.count();
      setPendingCount(count);
    };
    updateCount();
    const interval = setInterval(updateCount, 2000);
    return () => clearInterval(interval);
  }, [setPendingCount]);
  const processOutbox = useCallback(async () => {
    if (!isOnline || syncStatus === 'syncing') return;
    const entries = await db.outbox.limit(5).toArray();
    if (entries.length === 0) {
      setSyncStatus('idle');
      return;
    }
    setSyncStatus('syncing');
    addLog(`Sync Engine: Transmitting ${entries.length} signal packets to Global Uplink...`);
    try {
      for (const entry of entries) {
        try {
          // Actual API call to the Worker backend
          await api('/api/reports/uplink', {
            method: 'POST',
            body: JSON.stringify(entry.payload)
          });
          await db.transaction('rw', [db.reports, db.outbox], async () => {
            await db.reports.update(entry.payload.id, { status: 'sent' });
            await db.outbox.delete(entry.id);
          });
          addLog(`Sync: Signal ${entry.payload.id.substring(0, 8)} successfully bridged to Global Mesh.`);
        } catch (entryErr) {
          console.error('Entry Sync Error:', entryErr);
          addLog(`Sync Error: Signal ${entry.payload.id.substring(0, 8)} bridge failed. Retrying...`);
          // Increment retry count locally if needed
          await db.outbox.update(entry.id, { 
            retryCount: (entry.retryCount || 0) + 1,
            lastAttempt: Date.now()
          });
        }
      }
      setSyncStatus('idle');
    } catch (err) {
      console.error('Sync Batch Error:', err);
      setSyncStatus('error');
      addLog(`Kernel Error: Mesh uplink interrupted. Re-synchronizing...`);
    }
  }, [isOnline, syncStatus, addLog, setSyncStatus]);
  useEffect(() => {
    const syncInterval = setInterval(processOutbox, 10000);
    const pruneInterval = setInterval(pruneOldReports, 60000);
    return () => {
      clearInterval(syncInterval);
      clearInterval(pruneInterval);
    };
  }, [processOutbox]);
  return { isSyncing: syncStatus === 'syncing', isOnline };
}