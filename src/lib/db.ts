import Dexie, { type Table } from 'dexie';
import type { SentinelIdentity, SentinelReport, OutboxEntry } from '@shared/types';
export class SentinelDatabase extends Dexie {
  identity!: Table<SentinelIdentity>;
  reports!: Table<SentinelReport>;
  outbox!: Table<OutboxEntry>;
  constructor() {
    super('SentinelDB');
    this.version(1).stores({
      identity: 'id',
      reports: 'id, createdAt, status',
      outbox: 'id, opType'
    });
  }
}
export const db = new SentinelDatabase();
export async function pruneOldReports() {
  const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
  await db.reports.where('createdAt').below(oneDayAgo).delete();
}
export async function clearAllData() {
  await db.identity.clear();
  await db.reports.clear();
  await db.outbox.clear();
}