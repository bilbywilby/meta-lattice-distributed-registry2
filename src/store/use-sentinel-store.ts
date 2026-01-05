import { create } from 'zustand';
import type { SentinelIdentity, SentinelPeer } from '@shared/types';
interface SentinelState {
  activeIdentity: SentinelIdentity | null;
  isInitialized: boolean;
  currentView: 'input' | 'feed' | 'system';
  systemLogs: string[];
  discoveredPeers: SentinelPeer[];
  pendingPacketCount: number;
  setIdentity: (id: SentinelIdentity | null) => void;
  setInitialized: (val: boolean) => void;
  setView: (view: 'input' | 'feed' | 'system') => void;
  addLog: (msg: string) => void;
  clearLogs: () => void;
  addDiscoveredPeer: (peer: SentinelPeer) => void;
  setPendingCount: (count: number) => void;
}
export const useSentinelStore = create<SentinelState>((set) => ({
  activeIdentity: null,
  isInitialized: false,
  currentView: 'input',
  systemLogs: [],
  discoveredPeers: [],
  pendingPacketCount: 0,
  setIdentity: (identity) => set({ activeIdentity: identity }),
  setInitialized: (val) => set({ isInitialized: val }),
  setView: (view) => set({ currentView: view }),
  addLog: (msg) => set((state) => ({
    systemLogs: [`[${new Date().toLocaleTimeString()}] ${msg}`, ...state.systemLogs].slice(0, 50)
  })),
  clearLogs: () => set({ systemLogs: [] }),
  addDiscoveredPeer: (peer) => set((state) => {
    const filtered = state.discoveredPeers.filter(p => p.id !== peer.id);
    return { discoveredPeers: [peer, ...filtered].slice(0, 10) };
  }),
  setPendingCount: (count) => set({ pendingPacketCount: count }),
}));