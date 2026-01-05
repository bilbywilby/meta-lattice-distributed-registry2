import { IndexedEntity } from "./core-utils";
import type { RegistryItem } from "@shared/types";
import { MOCK_REGISTRY_ITEMS } from "@shared/mock-data";
export class RegistryItemEntity extends IndexedEntity<RegistryItem> {
  static readonly entityName = "node";
  static readonly indexName = "nodes";
  static readonly initialState: RegistryItem = { 
    id: "", 
    name: "", 
    type: "unknown", 
    tags: [], 
    metadata: {}, 
    createdAt: 0 
  };
  static seedData = MOCK_REGISTRY_ITEMS;
}