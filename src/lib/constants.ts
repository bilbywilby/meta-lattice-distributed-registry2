import type { SentinelReport } from "@shared/types";
/**
 * NODE_ZONES mapping
 * Uses privacy-jittered location hashes as keys for regional context.
 */
export const NODE_ZONES: Record<string, { city: string; label: string }> = {
  "LOC_A1B2C3D4": { city: "Bethlehem", label: "South Side Mesh" },
  "LOC_E5F6G7H8": { city: "Allentown", label: "Center City Hub" },
  "LOC_I9J0K1L2": { city: "Easton", label: "Riverside Node" },
};
/**
 * MOCK_PEER_REPORTS
 * Simulated signals from nearby mesh nodes.
 */
export const MOCK_PEER_REPORTS: SentinelReport[] = [
  {
    id: "sig_8f2a1b9c",
    title: "Congestion Alert",
    body: "Heavy packet loss detected near 4th St. Relay buffer saturated.",
    createdAt: Date.now() - 1000 * 60 * 5,
    status: "sent",
    tags: ["TRAFFIC"],
    locationHash: "LOC_A1B2C3D4",
    retryCount: 0,
    senderId: "NODE_76A2B1",
    isDecrypted: false
  },
  {
    id: "sig_3d4e5f6g",
    title: "Public Uplink Available",
    body: "Unsecured municipal proxy detected in Lehigh Gap. Bandwidth: 10Gbps.",
    createdAt: Date.now() - 1000 * 60 * 15,
    status: "sent",
    tags: ["INFRASTRUCTURE"],
    locationHash: "LOC_E5F6G7H8",
    retryCount: 0,
    senderId: "NODE_88C1X9",
    isDecrypted: false
  }
];
export const MOCK_USERS = [{ id: 'u1', name: 'Admin' }];
export const MOCK_CHATS = [];
export const MOCK_CHAT_MESSAGES = [];