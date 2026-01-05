import { Hono } from "hono";
import type { Env } from './core-utils';
import { IntelEntity, PostEntity, PerkEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { CreatePostRequest, CreateIntelRequest } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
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
    const data = await perk.getState();
    // Logic for validation would go here (e.g. checking user points via a UserEntity)
    // For Phase 2 we assume validation is handled by the frontend store points check
    return ok(c, { success: true, code: Math.random().toString(36).substring(2, 8).toUpperCase() });
  });
}