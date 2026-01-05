import type { SentinelReport, IntelItem, Perk } from "@shared/types";
/**
 * INITIAL_INTEL
 * Seed data for the intelligence registry.
 */
export const INITIAL_INTEL: IntelItem[] = [
  {
    id: "intel_bth_01",
    category: "ALERT",
    title: "Relay Node Desync",
    summary: "South Side mesh relays reporting clock drift. Potential temporal anomaly or packet injection detected near the Steel Stacks.",
    timestamp: Date.now() - 1000 * 60 * 120,
    tags: ["BETHLEHEM", "INFRASTRUCTURE"],
    zoneId: "LOC_A1B2C3D4"
  },
  {
    id: "intel_atn_05",
    category: "INTEL",
    title: "Synthwave Signal Peak",
    summary: "High-frequency radio burst localized near Hamilton District. Signal pattern matches known LV_HUB handshake protocols.",
    timestamp: Date.now() - 1000 * 60 * 45,
    tags: ["ALLENTOWN", "SIGNALS"],
    zoneId: "LOC_E5F6G7H8"
  },
  {
    id: "intel_est_09",
    category: "INFO",
    title: "Riverside Node Stable",
    summary: "Easton waterfront node has reached 99.9% uptime. Latency reduced by 12ms for local peer discovery.",
    timestamp: Date.now() - 1000 * 60 * 300,
    tags: ["EASTON", "STABILITY"],
    zoneId: "LOC_I9J0K1L2"
  }
];
/**
 * LOCAL_PERKS
 * Baseline mesh rewards for node maintenance.
 */
export const LOCAL_PERKS: Perk[] = [
  {
    id: "perk_coffee_01",
    vendor: "CyberBrew Bethlehem",
    offer: "Free Overclock Espresso",
    cost: 50,
    category: "FOOD",
    zoneId: "LOC_A1B2C3D4"
  },
  {
    id: "perk_repair_02",
    vendor: "Hamilton Hardware",
    offer: "15% off Solder & Flux",
    cost: 120,
    category: "SERVICE",
    zoneId: "LOC_E5F6G7H8"
  }
];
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