// Mavzularni daraxt tartibida joylaydi: avval asosiy mavzu, keyin uning ichidagilar.
import type {Domain} from "../types.ts";

export interface DomainTreeRow {
  domain: Domain;
  depth: number;
}

export function sortDomainTree(domains: Domain[]) {
  const rows: DomainTreeRow[] = [];

  function addChildren(parentId: number | null, depth: number) {
    const children = domains.filter((domain) => domain.parentId === parentId);
    for (const child of children) {
      rows.push({domain: child, depth});
      addChildren(child.id, depth + 1);
    }
  }

  addChildren(null, 0);
  return rows;
}
