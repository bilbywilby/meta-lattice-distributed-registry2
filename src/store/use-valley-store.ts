import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ValleyZone, SystemLog } from '@shared/types';
interface ValleyState {
  activeZone: ValleyZone | null;
  points: number;
  logs: SystemLog[];
  setZone: (zone: ValleyZone) => void;
  addPoints: (amount: number) => void;
  addLog: (type: SystemLog['type'], message: string) => void;
  redeemPerk: (cost: number, vendor: string) => boolean;
  clearLogs: () => void;
}
export const useValleyStore = create<ValleyState>()(
  persist(
    (set, get) => ({
      activeZone: null,
      points: 5,
      logs: [{ id: 'init', type: 'SYSTEM', message: 'Neural link initialized.', timestamp: Date.now() }],
      setZone: (zone) => set((state) => ({
        activeZone: zone,
        points: state.activeZone ? state.points : 5,
        logs: [
          ...state.logs,
          { id: crypto.randomUUID(), type: 'SYSTEM', message: `Linked to Zone: ${zone.city}`, timestamp: Date.now() }
        ]
      })),
      addPoints: (amount) => set((state) => ({
        points: state.points + amount
      })),
      addLog: (type, message) => set((state) => ({
        logs: [...state.logs, { id: crypto.randomUUID(), type, message, timestamp: Date.now() }]
      })),
      redeemPerk: (cost, vendor) => {
        const points = get().points;
        if (points < cost) return false;
        set((state) => ({
          points: state.points - cost,
          logs: [
            ...state.logs,
            { id: crypto.randomUUID(), type: 'REWARD', message: `Perk redeemed at ${vendor}. -${cost} Power.`, timestamp: Date.now() }
          ]
        }));
        return true;
      },
      clearLogs: () => set({ logs: [] })
    }),
    {
      name: 'valley-hub-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);