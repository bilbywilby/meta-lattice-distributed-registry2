export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface RegistryItem {
  id: string;
  name: string;
  type: string;
  tags: string[];
  metadata: Record<string, any>;
  createdAt: number;
}
export interface CreateRegistryItemRequest {
  name: string;
  type: string;
  tags?: string[];
  metadata?: Record<string, any>;
}
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}