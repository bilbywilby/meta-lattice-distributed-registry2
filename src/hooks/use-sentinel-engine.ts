import { useEffect, useState, useCallback } from 'react';
import { db, pruneOldReports } from '@/lib/db';
import { useSentinelStore } from '@/store/use-sentinel-store';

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
    addLog(`Sync Engine: Transmitting ${entries.length} packet batch to municipal uplink...`);
    
    try {
      for (const entry of entries) {
        // Mock latency for each packet
        await new Promise(r => setTimeout(r, 800));
        try {
          await db.transaction('rw', [db.reports, db.outbox], async () => {
            await db.reports.update(entry.payload.id, { status: 'sent' });
            await db.outbox.delete(entry.id);
          });
          addLog(`Sync: Packet ${entry.id.substring(0, 8)} finalized and transmitted.`);
        } catch (entryErr) {
          console.error('Entry Sync Error:', entryErr);
          addLog(`Sync Error: Packet ${entry.id.substring(0, 8)} failed. Requeuing.`);
        }
      }
      setSyncStatus('idle');
    } catch (err) {
      console.error('Sync Error:', err);
      setSyncStatus('error');
      addLog(`Sync Error: Transmit failure. Requeuing batch for next cycle.`);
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
//