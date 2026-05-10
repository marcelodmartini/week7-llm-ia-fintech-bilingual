import type { ResourceCatalogEntry, ToolCatalogEntry } from "./types.ts";

function scoreEntry(query: string, domain: string, tags: string[], nameLike: string[]): number {
  const q = query.toLowerCase();
  let score = 0;

  if (q.includes(domain)) score += 2;
  for (const tag of tags) {
    if (q.includes(tag.toLowerCase())) score += 1.5;
  }
  for (const item of nameLike) {
    if (q.includes(item.toLowerCase())) score += 1;
  }

  if (q.includes("fraude") && domain === "fraud") score += 2;
  if (q.includes("international") && domain === "fraud") score += 1;
  if (q.includes("internacional") && domain === "fraud") score += 1;
  if ((q.includes("compra") || q.includes("purchase")) && domain === "payments") score += 1;
  if ((q.includes("disputa") || q.includes("dispute")) && tags.includes("dispute")) score += 2;
  if ((q.includes("documento") || q.includes("document")) && domain === "kyc") score += 2;

  return score;
}

export class ToolSearchEngine {
  private readonly catalog: ToolCatalogEntry[];

  constructor(catalog: ToolCatalogEntry[]) {
    this.catalog = catalog;
  }

  search(query: string, topK = 3): ToolCatalogEntry[] {
    return [...this.catalog]
      .map((entry) => ({
        entry,
        score: scoreEntry(query, entry.domain, entry.tags, [entry.name, entry.title, entry.description])
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .map((item) => item.entry);
  }
}

export class ResourceSearchEngine {
  private readonly catalog: ResourceCatalogEntry[];

  constructor(catalog: ResourceCatalogEntry[]) {
    this.catalog = catalog;
  }

  search(query: string, topK = 3): ResourceCatalogEntry[] {
    return [...this.catalog]
      .map((entry) => ({
        entry,
        score: scoreEntry(query, entry.domain, entry.tags, [entry.uri, entry.title, entry.description])
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .map((item) => item.entry);
  }
}
