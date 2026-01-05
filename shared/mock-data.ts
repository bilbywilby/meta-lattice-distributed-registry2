import type { RegistryItem } from './types';
export const MOCK_REGISTRY_ITEMS: RegistryItem[] = [
  {
    id: 'node_8f2a1b9c',
    name: 'Primary Edge Gateway',
    type: 'Gateway',
    tags: ['production', 'infrastructure', 'us-east'],
    metadata: { version: '2.4.1', latency_threshold: 50, protocol: 'HTTP/3' },
    createdAt: Date.now() - 1000 * 60 * 60 * 24
  },
  {
    id: 'node_3d4e5f6g',
    name: 'Auth-Service-Lattice',
    type: 'Service',
    tags: ['security', 'internal', 'auth'],
    metadata: { provider: 'MetaLattice', timeout: '200ms', retries: 3 },
    createdAt: Date.now() - 1000 * 60 * 60 * 12
  },
  {
    id: 'node_1a2b3c4d',
    name: 'Distributed Ledger V1',
    type: 'Storage',
    tags: ['database', 'immutable'],
    metadata: { engine: 'DurableObjects', region: 'global', replication: 'strict' },
    createdAt: Date.now() - 1000 * 60 * 30
  },
  {
    id: 'node_x9y8z7w6',
    name: 'Metrics Aggregator',
    type: 'Utility',
    tags: ['monitoring', 'telemetry'],
    metadata: { interval: '10s', exporters: ['prometheus', 'datadog'] },
    createdAt: Date.now() - 1000 * 60 * 5
  },
  {
    id: 'node_p5q4r3s2',
    name: 'CDN Optimizer Node',
    type: 'Optimizer',
    tags: ['edge', 'cache'],
    metadata: { strategy: 'LRI', compression: 'brotli' },
    createdAt: Date.now() - 1000 * 60 * 60 * 2
  }
];
export const MOCK_USERS = [{ id: 'u1', name: 'Admin' }];
export const MOCK_CHATS = [];
export const MOCK_CHAT_MESSAGES = [];