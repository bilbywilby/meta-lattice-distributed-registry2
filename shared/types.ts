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