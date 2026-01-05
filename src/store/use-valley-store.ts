import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ValleyZone, SocialPost, SystemLog } from '@shared/types';
interface ValleyState {
  activeZone: ValleyZone | null;
  points: number;
  logs: SystemLog[];
  posts: SocialPost[];
  outbox: SocialPost[];
  setZone: (zone: ValleyZone) => void;
  addPost: (content: string, location: string, isLocal: boolean) => void;
  addLog: (type: SystemLog['type'], message: string) => void;
  redeemPerk: (cost: number, vendor: string) => boolean;
  clearLogs: () => void;
}
export const useValleyStore = create<ValleyState>()(
  persist(
    (set, get) => ({
      activeZone: null,
      points: 5, // Initial points for neural link
      logs: [{ id: 'init', type: 'SYSTEM', message: 'Neural link initialized.', timestamp: Date.now() }],
      posts: [],
      outbox: [],
      setZone: (zone) => set((state) => ({
        activeZone: zone,
        points: state.activeZone ? state.points : 5,
        logs: [
          ...state.logs,
          { id: crypto.randomUUID(), type: 'SYSTEM', message: `Linked to Zone: ${zone.city}`, timestamp: Date.now() }
        ]
      })),
      addPost: (content, location, isLocal) => {
        const newPost: SocialPost = {
          id: crypto.randomUUID(),
          author: "Operator",
          content,
          location,
          timestamp: Date.now(),
          upvotes: 0,
          isLocal
        };
        set((state) => ({
          posts: [newPost, ...state.posts],
          points: state.points + 5,
          logs: [
            ...state.logs,
            { id: crypto.randomUUID(), type: 'SOCIAL', message: `Intel broadcast shared. +5 Power.`, timestamp: Date.now() }
          ]
        }));
      },
      addLog: (type, message) => set((state) => ({
        logs: [...state.logs, { id: crypto.randomUUID(), type, message, timestamp: Date.now() }]
      })),
      redeemPerk: (cost, vendor) => {
        const { points } = get();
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