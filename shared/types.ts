export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type ZoneColor = 'cyan' | 'magenta' | 'lime' | 'amber';
export interface ValleyZone {
  id: string;
  city: string;
  zip: string;
  color: ZoneColor;
  streets: string[];
}
export interface IntelItem {
  id: string;
  category: 'URGENT' | 'SITREP' | 'INTEL' | 'EVENT';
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
  category: 'FOOD' | 'GEAR' | 'ACCESS';
  zoneId: string;
}
export interface SystemLog {
  id: string;
  type: 'SYSTEM' | 'REWARD' | 'INTEL' | 'SOCIAL' | 'ERROR';
  message: string;
  timestamp: number;
}
export interface UserProfile {
  activeZone: ValleyZone | null;
  points: number;
  hasOnboarded: boolean;
}
export interface CreatePostRequest {
  content: string;
  location: string;
  isLocal: boolean;
}
export interface CreateIntelRequest {
  category: IntelItem['category'];
  title: string;
  summary: string;
  tags: string[];
  zoneId: string;
}
export interface PointTransaction {
  amount: number;
  reason: string;
  timestamp: number;
}