import { Hono } from "hono";
import type { Env } from './core-utils';
import { IntelEntity, PostEntity, PerkEntity, ReportEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { CreatePostRequest, CreateIntelRequest, SentinelReport } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // MESH REPORT ROUTES
  app.get('/api/reports/feed', async (c) => {
    const cursor = c.req.query('cursor');
    const limit = c.req.query('limit');
    const result = await ReportEntity.list(c.env, cursor ?? null, limit ? Number(limit) : 50);
    // Sort by timestamp desc since IndexedEntity list order is by ID/Index order
    const sortedItems = [...result.items].sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, { ...result, items: sortedItems });
  });
  app.post('/api/reports/uplink', async (c) => {
    const body = await c.req.json() as SentinelReport;
    if (!body.id || !body.title || !body.body) {
      return bad(c, 'Invalid signal payload: Missing required integrity fields');
    }
    const report = await ReportEntity.create(c.env, {
      ...body,
      status: 'sent', // Mark as sent when it reaches the global uplink
      createdAt: body.createdAt || Date.now()
    });
    return ok(c, report);
  });
  // INTEL ROUTES
  app.get('/api/intel', async (c) => {
    await IntelEntity.ensureSeed(c.env);
    const cursor = c.req.query('cursor');
    const limit = c.req.query('limit');
    const result = await IntelEntity.list(c.env, cursor ?? null, limit ? Number(limit) : 20);
    return ok(c, result);
  });
  // POST ROUTES
  app.get('/api/posts', async (c) => {
    const cursor = c.req.query('cursor');
    const result = await PostEntity.list(c.env, cursor ?? null, 15);
    return ok(c, result);
  });
  app.post('/api/posts', async (c) => {
    const body = await c.req.json() as CreatePostRequest;
    if (!body.content?.trim()) return bad(c, 'Content required');
    const post = await PostEntity.create(c.env, {
      id: crypto.randomUUID(),
      author: "Operator",
      content: body.content,
      location: body.location || "Unknown",
      timestamp: Date.now(),
      upvotes: 0,
      isLocal: body.isLocal ?? true
    });
    return ok(c, post);
  });
  // PERK ROUTES
  app.get('/api/perks', async (c) => {
    await PerkEntity.ensureSeed(c.env);
    const result = await PerkEntity.list(c.env, null, 50);
    return ok(c, result);
  });
  app.post('/api/perks/:id/redeem', async (c) => {
    const id = c.req.param('id');
    const perk = new PerkEntity(c.env, id);
    if (!await perk.exists()) return notFound(c, 'Perk not found');
    return ok(c, { success: true, code: Math.random().toString(36).substring(2, 8).toUpperCase() });
  });
}