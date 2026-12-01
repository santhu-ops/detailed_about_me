export interface Order {
  id: string;
  date: string; // YYYY-MM-DD
  category: string;
  region: string;
  customerId: string;
  revenue: number;
  cost: number;
}

export const CATEGORIES = ["Electronics", "Home", "Apparel", "Beauty", "Grocery"] as const;
export const REGIONS = ["North", "South", "East", "West"] as const;

/** Small deterministic PRNG so the demo dataset is identical on every load. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PRICE: Record<string, [number, number, number]> = {
  // [min, max, cost ratio]
  Electronics: [120, 900, 0.78],
  Home: [40, 320, 0.64],
  Apparel: [20, 180, 0.52],
  Beauty: [12, 90, 0.45],
  Grocery: [8, 60, 0.82],
};

/** Fictional demonstration data generated for this portfolio. No real business or client data. */
export function generateOrders(count = 600, seed = 20260101): Order[] {
  const rand = mulberry32(seed);
  const orders: Order[] = [];
  for (let i = 0; i < count; i++) {
    const month = Math.floor(rand() * 12);
    // Mild seasonality: later months slightly busier.
    const adjusted = Math.min(11, Math.floor(month + rand() * (month / 6)));
    const day = 1 + Math.floor(rand() * 28);
    const category = CATEGORIES[Math.floor(rand() * CATEGORIES.length)];
    const region = REGIONS[Math.floor(rand() * REGIONS.length)];
    const [min, max, ratio] = PRICE[category];
    const revenue = Math.round(min + rand() * (max - min));
    const cost = Math.round(revenue * (ratio + (rand() - 0.5) * 0.12));
    orders.push({
      id: `ORD-${String(1000 + i)}`,
      date: `2025-${String(adjusted + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      category,
      region,
      customerId: `C${String(1 + Math.floor(rand() * 140)).padStart(3, "0")}`,
      revenue,
      cost,
    });
  }
  return orders.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
}

export const demoOrders = generateOrders();
export const DATE_MIN = "2025-01-01";
export const DATE_MAX = "2025-12-28";
