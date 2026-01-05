import { create } from 'zustand';
import type { SentinelIdentity, SentinelPeer } from '@shared/types';
import { purgeDatabase } from '@/lib/db';
interface SecurityMasks {
  uaSpoofing: boolean;
  ipMasking: boolean;
  antiFingerprint: boolean;
}
interface SentinelState {
  activeIdentity: SentinelIdentity | null;
  isInitialized: boolean;
  isOnline: boolean;
  currentView: 'input' | 'feed' | 'system';
  systemLogs: string[];
  discoveredPeers: SentinelPeer[];
  pendingPacketCount: number;
  syncStatus: 'idle' | 'syncing' | 'error';
  securityMasks: SecurityMasks;
  setIdentity: (id: SentinelIdentity | null) => void;
  setInitialized: (val: boolean) => void;
  setIsOnline: (val: boolean) => void;
  setView: (view: 'input' | 'feed' | 'system') => void;
  addLog: (msg: string) => void;
  clearLogs: () => void;
  addDiscoveredPeer: (peer: SentinelPeer) => void;
  setPendingCount: (count: number) => void;
  setSyncStatus: (status: 'idle' | 'syncing' | 'error') => void;
  toggleSecurityMask: (mask: keyof SecurityMasks) => void;
  resetSystem: () => Promise<void>;
}
export const useSentinelStore = create<SentinelState>((set, get) => ({
  activeIdentity: null,
  isInitialized: false,
  isOnline: true,
  currentView: 'input',
  systemLogs: [],
  discoveredPeers: [],
  pendingPacketCount: 0,
  syncStatus: 'idle',
  securityMasks: {
    uaSpoofing: true,
    ipMasking: true,
    antiFingerprint: true,
  },
  setIdentity: (identity) => set({ activeIdentity: identity }),
  setInitialized: (val) => set({ isInitialized: val }),
  setIsOnline: (val) => set({ isOnline: val }),
  setView: (view) => set({ currentView: view }),
  addLog: (msg) => set((state) => {
    const timestamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
    const newLog = `[${timestamp}] ${msg}`;
    return {
      systemLogs: [newLog, ...state.systemLogs].slice(0, 50)
    };
  }),
  clearLogs: () => set({ systemLogs: [] }),
  addDiscoveredPeer: (peer) => set((state) => {
    const filtered = state.discoveredPeers.filter(p => p.id !== peer.id);
    return { discoveredPeers: [peer, ...filtered].slice(0, 10) };
  }),
  setPendingCount: (count) => set({ pendingPacketCount: count }),
  setSyncStatus: (status) => set({ syncStatus: status }),
  toggleSecurityMask: (mask) => set((state) => {
    const newVal = !state.securityMasks[mask];
    const label = mask.replace(/([A-Z])/g, ' $1').toLowerCase();
    get().addLog(`Security: ${label} ${newVal ? 'ENABLED' : 'DISABLED'}`);
    return {
      securityMasks: { ...state.securityMasks, [mask]: newVal }
    };
  }),
  resetSystem: async () => {
    await purgeDatabase();
    set({
      activeIdentity: null,
      isInitialized: false,
      isOnline: true,
      currentView: 'input',
      systemLogs: [],
      discoveredPeers: [],
      pendingPacketCount: 0,
      syncStatus: 'idle'
    });
    window.location.reload();
  },
}));