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

export const MOCK_PEER_REPORTS = [
  {
    id: 'report_8f2a1b9c',
    senderId: 'NODE_A1B2C3',
    title: 'Grid Anomaly Detected',
    body: 'Unidentified signal burst at sector 7G. Possible probe attempt.',
    tags: ['ALERT', 'SECTOR7'],
    createdAt: Date.now() - 1000*60*15
  },
  {
    id: 'report_3d4e5f6g',
    senderId: 'NODE_D7E8F9',
    title: 'Neon Cascade Failure',
    body: 'Cascade overload in the undergrid. Synthwave amplifiers compromised.',
    tags: ['CRITICAL', 'UNDERGRID'],
    createdAt: Date.now() - 1000*60*25
  },
  {
    id: 'report_1a2b3c4d',
    senderId: 'NODE_G1H2I3',
    title: 'Shadow Protocol Breach',
    body: 'Ghost runner detected in dark pool. Quantum signature mismatch.',
    tags: ['BREACH', 'DARKPOOL'],
    createdAt: Date.now() - 1000*60*8
  },
  {
    id: 'report_x9y8z7w6',
    senderId: 'NODE_J4K5L6',
    title: 'Chrome Spike Intrusion',
    body: 'High-frequency chrome spike hitting lattice relays. Deploy countermeasures.',
    tags: ['INTRUSION', 'LATTICE'],
    createdAt: Date.now() - 1000*60*35
  },
  {
    id: 'report_p5q4r3s2',
    senderId: 'NODE_M7N8O9',
    title: 'Void Signal Echo',
    body: 'Echo from the void sector. Non-standard encryption detected.',
    tags: ['VOID', 'ENCRYPTION'],
    createdAt: Date.now() - 1000*60*45
  }
];