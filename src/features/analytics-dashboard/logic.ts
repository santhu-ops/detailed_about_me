import type { Order } from "./data";

export interface Filters {
  from: string;
  to: string;
  category: string; // "all" or a category
  region: string; // "all" or a region
}

export interface Kpis {
  revenue: number;
  orders: number;
  customers: number;
  profit: number;
  margin: number; // 0..1
}

export type SortKey = "date" | "id" | "category" | "region" | "revenue" | "profit";
export interface Sort {
  key: SortKey;
  dir: "asc" | "desc";
}

export const profitOf = (o: Order) => o.revenue - o.cost;

export function filterOrders(orders: Order[], f: Filters): Order[] {
  return orders.filter(
    (o) =>
      o.date >= f.from &&
      o.date <= f.to &&
      (f.category === "all" || o.category === f.category) &&
      (f.region === "all" || o.region === f.region),
  );
}

export function computeKpis(orders: Order[]): Kpis {
  const revenue = orders.reduce((s, o) => s + o.revenue, 0);
  const profit = orders.reduce((s, o) => s + profitOf(o), 0);
  return {
    revenue,
    orders: orders.length,
    customers: new Set(orders.map((o) => o.customerId)).size,
    profit,
    margin: revenue === 0 ? 0 : profit / revenue,
  };
}

export interface Point {
  label: string;
  value: number;
}

/** Revenue by calendar month for every month spanned by the filter range (zeros included). */
export function monthlyRevenue(orders: Order[], from: string, to: string): Point[] {
  if (from > to) return [];
  const totals = new Map<string, number>();
  for (const o of orders) {
    const key = o.date.slice(0, 7);
    totals.set(key, (totals.get(key) ?? 0) + o.revenue);
  }
  const points: Point[] = [];
  let [y, m] = from.slice(0, 7).split("-").map(Number);
  const [ey, em] = to.slice(0, 7).split("-").map(Number);
  while (y < ey || (y === ey && m <= em)) {
    const key = `${y}-${String(m).padStart(2, "0")}`;
    points.push({ label: key, value: totals.get(key) ?? 0 });
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return points;
}

export function revenueBy(orders: Order[], field: "category" | "region", keys: readonly string[]): Point[] {
  return keys
    .map((k) => ({ label: k, value: orders.filter((o) => o[field] === k).reduce((s, o) => s + o.revenue, 0) }))
    .sort((a, b) => b.value - a.value);
}

export function sortOrders(orders: Order[], sort: Sort): Order[] {
  const dir = sort.dir === "asc" ? 1 : -1;
  const val = (o: Order) => (sort.key === "profit" ? profitOf(o) : o[sort.key]);
  return [...orders].sort((a, b) => {
    const x = val(a);
    const y = val(b);
    const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
    return c * dir || a.id.localeCompare(b.id);
  });
}

const csvCell = (v: string | number) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function toCsv(orders: Order[]): string {
  const header = ["order_id", "date", "category", "region", "customer_id", "revenue", "cost", "profit"];
  const rows = orders.map((o) => [o.id, o.date, o.category, o.region, o.customerId, o.revenue, o.cost, profitOf(o)]);
  return [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
}

export const formatMoney = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
export const formatPct = (n: number) => `${(n * 100).toFixed(1)}%`;
