export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type SentinelStatus = 'local' | 'queued' | 'sent' | 'failed';
export interface SentinelIdentity {
  id: string; // 12-char derived Node ID
  publicKey: string; // Exported SPKI string
  createdAt: number;
}
export interface SentinelReport {
  id: string;
  createdAt: number;
  status: SentinelStatus;
  title: string;
  body: string;
  tags: string[];
  locationHash: string; // Jittered location hash
  retryCount: number;
  senderId?: string; // Node ID of the sender for peer reports
  isDecrypted?: boolean; // Decryption state for UI
}
export interface SentinelPeer {
  id: string;
  signalStrength: number; // 0.0 to 1.0
  lastSeen: number;
}
export interface OutboxEntry {
  id: string;
  opType: 'create' | 'update' | 'delete';
  payload: any;
  retryCount: number;
  lastAttempt: number;
}
export interface SystemStats {
  outboxCount: number;
  isOnline: boolean;
  totalReports: number;
  lastSync: number | null;
}
// Legacy / Worker Integration Types
export interface RegistryItem {
  id: string;
  name: string;
  type: string;
  tags: string[];
  metadata: Record<string, any>;
  createdAt: number;
}
export interface IntelItem {
  id: string;
  category: "INTEL" | "ALERT" | "INFO";
  title: string;
  summary: string;
  timestamp: number;
  tags: string[];
  zoneId: string;
}
export interface SocialPost {
  id: string;
  author: string;
  content: string;
  location: string;
  timestamp: number;
  upvotes: number;
  isLocal: boolean;
}
export interface Perk {
  id: string;
  vendor: string;
  offer: string;
  cost: number;
  category: "FOOD" | "RETAIL" | "SERVICE";
  zoneId: string;
}
export interface CreatePostRequest {
  content: string;
  location?: string;
  isLocal?: boolean;
}
export interface CreateIntelRequest {
  title: string;
  summary: string;
  category: IntelItem["category"];
  tags: string[];
  zoneId: string;
}