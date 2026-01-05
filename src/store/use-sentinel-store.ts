import { create } from 'zustand';
import type { SentinelIdentity } from '@shared/types';
interface SentinelState {
  activeIdentity: SentinelIdentity | null;
  isInitialized: boolean;
  currentView: 'input' | 'feed' | 'system';
  systemLogs: string[];
  setIdentity: (id: SentinelIdentity | null) => void;
  setInitialized: (val: boolean) => void;
  setView: (view: 'input' | 'feed' | 'system') => void;
  addLog: (msg: string) => void;
  clearLogs: () => void;
}
export const useSentinelStore = create<SentinelState>((set) => ({
  activeIdentity: null,
  isInitialized: false,
  currentView: 'input',
  systemLogs: [],
  setIdentity: (identity) => set({ activeIdentity: identity }),
  setInitialized: (val) => set({ isInitialized: val }),
  setView: (view) => set({ currentView: view }),
  addLog: (msg) => set((state) => ({ 
    systemLogs: [`[${new Date().toLocaleTimeString()}] ${msg}`, ...state.systemLogs].slice(0, 50) 
  })),
  clearLogs: () => set({ systemLogs: [] }),
}));