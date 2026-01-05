import Dexie, { type Table } from 'dexie';
import type { SentinelIdentity, SentinelReport, OutboxEntry, SentinelPeer } from '@shared/types';
export class SentinelDatabase extends Dexie {
  identity!: Table<SentinelIdentity>;
  reports!: Table<SentinelReport>;
  outbox!: Table<OutboxEntry>;
  peers!: Table<SentinelPeer>;
  constructor() {
    super('SentinelDB');
    this.version(2).stores({
      identity: 'id',
      reports: 'id, createdAt, status, locationHash',
      outbox: 'id, opType, lastAttempt, retryCount',
      peers: 'id, lastSeen'
    });
  }
}
export const db = new SentinelDatabase();
export async function pruneOldReports() {
  const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
  await db.reports.where('createdAt').below(oneDayAgo).delete();
  // Also prune old outbox entries that have failed too many times
  await db.outbox.where('retryCount').above(10).delete();
}
export async function purgeDatabase() {
  await Promise.all([
    db.identity.clear(),
    db.reports.clear(),
    db.outbox.clear(),
    db.peers.clear()
  ]);
  localStorage.clear();
}