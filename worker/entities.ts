import { IndexedEntity } from "./core-utils";
import type { IntelItem, SocialPost, Perk, SentinelReport } from "@shared/types";
import { INITIAL_INTEL, LOCAL_PERKS } from "../src/lib/constants";
export class IntelEntity extends IndexedEntity<IntelItem> {
  static readonly entityName = "intel";
  static readonly indexName = "intel_index";
  static readonly initialState: IntelItem = {
    id: "",
    category: "INTEL",
    title: "",
    summary: "",
    timestamp: 0,
    tags: [],
    zoneId: ""
  };
  static seedData = INITIAL_INTEL;
}
export class PostEntity extends IndexedEntity<SocialPost> {
  static readonly entityName = "post";
  static readonly indexName = "posts_index";
  static readonly initialState: SocialPost = {
    id: "",
    author: "Anonymous",
    content: "",
    location: "",
    timestamp: 0,
    upvotes: 0,
    isLocal: true
  };
}
export class PerkEntity extends IndexedEntity<Perk> {
  static readonly entityName = "perk";
  static readonly indexName = "perks_index";
  static readonly initialState: Perk = {
    id: "",
    vendor: "",
    offer: "",
    cost: 0,
    category: "FOOD",
    zoneId: ""
  };
  static seedData = LOCAL_PERKS;
}
export class ReportEntity extends IndexedEntity<SentinelReport> {
  static readonly entityName = "sentinel_report";
  static readonly indexName = "reports_index";
  static readonly initialState: SentinelReport = {
    id: "",
    createdAt: 0,
    status: 'sent',
    title: "",
    body: "",
    tags: [],
    locationHash: "",
    retryCount: 0
  };
}