// Live stock counts for product listings. One inventoryItemsV3 query serves
// every ProductCard on a page: the fetch is TTL-cached with in-flight dedup
// (same pattern as categories.ts), so N cards → at most one API call per TTL
// window. Returns {} on any failure so callers render gracefully without a
// stock label.
//
// Quantities here power a *display* label only — the authoritative OOS gate
// on the product page stays the per-product inventoryItemsV3 query in
// products/[slug].astro (see its "Variant OOS gate" note).
import { inventoryItemsV3 } from "@wix/stores";

export interface ProductStock {
  // Sum of tracked-variant quantities. null when no variant tracks inventory
  // (untracked = always purchasable, so there is no meaningful count).
  quantity: number | null;
  tracked: boolean;
}

// Stock moves with every purchase — keep the window short.
const STOCK_TTL_MS = 60 * 1000;
let stockCache: { at: number; data: Record<string, ProductStock> } | null = null;
let inflightStock: Promise<Record<string, ProductStock>> | null = null;

async function fetchStockByProduct(): Promise<Record<string, ProductStock>> {
  const byProduct: Record<string, ProductStock> = {};
  // Catalog is small (tens of products); a single unfiltered page covers it.
  // If the response ever pages, we still show correct labels for the first
  // page and omit the rest — display-only, so that degrade is acceptable.
  const inv: any = await inventoryItemsV3.queryInventoryItems({});
  for (const item of (inv?.items ?? inv?.inventoryItems ?? []) as any[]) {
    const productId = item?.productId;
    if (!productId) continue;
    const entry = (byProduct[productId] ??= { quantity: null, tracked: false });
    if (item.trackQuantity === true) {
      entry.tracked = true;
      entry.quantity = (entry.quantity ?? 0) + Number(item.quantity ?? 0);
    }
  }
  return byProduct;
}

export async function getStockByProduct(): Promise<Record<string, ProductStock>> {
  if (stockCache && Date.now() - stockCache.at < STOCK_TTL_MS) {
    return stockCache.data;
  }
  if (inflightStock) return inflightStock;
  inflightStock = (async () => {
    try {
      const data = await fetchStockByProduct();
      stockCache = { at: Date.now(), data };
      return data;
    } catch (err) {
      console.error("[inventory] stock query failed:", err);
      return {};
    } finally {
      inflightStock = null;
    }
  })();
  return inflightStock;
}

export interface StockLabel {
  text: string;
  tone: "default" | "low" | "oos";
}

// Shared label rules so cards and the product page never disagree:
// untracked → no label; 0 → out of stock; ≤3 → low-stock nudge; else count.
export function stockLabel(stock: ProductStock | undefined): StockLabel | null {
  if (!stock || !stock.tracked || stock.quantity == null) return null;
  if (stock.quantity <= 0) return { text: "Out of stock", tone: "oos" };
  if (stock.quantity <= 3) return { text: `Only ${stock.quantity} left`, tone: "low" };
  return { text: `${stock.quantity} in stock`, tone: "default" };
}
