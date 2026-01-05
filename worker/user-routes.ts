import { Hono } from "hono";
import type { Env } from './core-utils';
import { RegistryItemEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
import type { CreateRegistryItemRequest } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // NODES LIST
  app.get('/api/nodes', async (c) => {
    await RegistryItemEntity.ensureSeed(c.env);
    const cursor = c.req.query('cursor');
    const limit = c.req.query('limit');
    const page = await RegistryItemEntity.list(
      c.env, 
      cursor ?? null, 
      limit ? Math.max(1, (Number(limit) | 0)) : 20
    );
    return ok(c, page);
  });
  // NODE DETAILS
  app.get('/api/nodes/:id', async (c) => {
    const id = c.req.param('id');
    const node = new RegistryItemEntity(c.env, id);
    if (!await node.exists()) return notFound(c, 'Node not found');
    return ok(c, await node.getState());
  });
  // CREATE NODE
  app.post('/api/nodes', async (c) => {
    const body = (await c.req.json()) as CreateRegistryItemRequest;
    if (!body.name?.trim() || !body.type?.trim()) {
      return bad(c, 'Name and Type are required');
    }
    const newNode = {
      id: `node_${crypto.randomUUID().split('-')[0]}`,
      name: body.name.trim(),
      type: body.type.trim(),
      tags: body.tags || [],
      metadata: body.metadata || {},
      createdAt: Date.now()
    };
    const result = await RegistryItemEntity.create(c.env, newNode);
    return ok(c, result);
  });
  // DELETE NODE
  app.delete('/api/nodes/:id', async (c) => {
    const id = c.req.param('id');
    const deleted = await RegistryItemEntity.delete(c.env, id);
    return ok(c, { id, deleted });
  });
}