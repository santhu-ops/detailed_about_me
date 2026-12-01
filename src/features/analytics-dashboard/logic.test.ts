import { describe, expect, it } from "vitest";
import { CATEGORIES, DATE_MAX, DATE_MIN, REGIONS, demoOrders, generateOrders, type Order } from "./data";
import { computeKpis, filterOrders, monthlyRevenue, revenueBy, sortOrders, toCsv, type Filters } from "./logic";

const o = (id: string, date: string, category: string, region: string, customerId: string, revenue: number, cost: number): Order => ({ id, date, category, region, customerId, revenue, cost });

const fixture: Order[] = [
  o("A", "2025-01-10", "Home", "North", "C1", 100, 60),
  o("B", "2025-01-20", "Home", "South", "C2", 200, 100),
  o("C", "2025-02-05", "Beauty", "North", "C1", 50, 20),
  o("D", "2025-03-15", "Apparel", "East", "C3", 150, 90),
];
const all: Filters = { from: "2025-01-01", to: "2025-12-31", category: "all", region: "all" };

describe("analytics KPIs", () => {
  it("computes revenue, orders, distinct customers, profit and margin", () => {
    const k = computeKpis(fixture);
    expect(k.revenue).toBe(500);
    expect(k.orders).toBe(4);
    expect(k.customers).toBe(3);
    expect(k.profit).toBe(230);
    expect(k.margin).toBeCloseTo(0.46, 5);
  });

  it("handles an empty selection without dividing by zero", () => {
    expect(computeKpis([])).toEqual({ revenue: 0, orders: 0, customers: 0, profit: 0, margin: 0 });
  });
});

describe("analytics filters", () => {
  it("filters by category, region and date range together", () => {
    expect(filterOrders(fixture, { ...all, category: "Home" }).map((x) => x.id)).toEqual(["A", "B"]);
    expect(filterOrders(fixture, { ...all, region: "North" }).map((x) => x.id)).toEqual(["A", "C"]);
    expect(filterOrders(fixture, { ...all, from: "2025-02-01", to: "2025-02-28" }).map((x) => x.id)).toEqual(["C"]);
    expect(filterOrders(fixture, { ...all, category: "Home", region: "North" }).map((x) => x.id)).toEqual(["A"]);
  });

  it("returns nothing when the range is inverted", () => {
    expect(filterOrders(fixture, { ...all, from: "2025-06-01", to: "2025-01-01" })).toEqual([]);
  });
});

describe("analytics breakdowns come from the same filtered data", () => {
  it("trend, category and region totals all equal the KPI revenue", () => {
    for (const f of [all, { ...all, category: "Home" }, { ...all, region: "North", from: "2025-02-01" }]) {
      const rows = filterOrders(fixture, f);
      const k = computeKpis(rows);
      expect(monthlyRevenue(rows, f.from, f.to).reduce((s, p) => s + p.value, 0)).toBe(k.revenue);
      expect(revenueBy(rows, "category", CATEGORIES).reduce((s, p) => s + p.value, 0)).toBe(k.revenue);
      expect(revenueBy(rows, "region", REGIONS).reduce((s, p) => s + p.value, 0)).toBe(k.revenue);
    }
  });

  it("holds for the generated demo dataset under a filter", () => {
    const f: Filters = { from: "2025-03-01", to: "2025-09-30", category: "Electronics", region: "all" };
    const rows = filterOrders(demoOrders, f);
    const k = computeKpis(rows);
    expect(rows.length).toBeGreaterThan(0);
    expect(monthlyRevenue(rows, f.from, f.to).reduce((s, p) => s + p.value, 0)).toBe(k.revenue);
    expect(revenueBy(rows, "region", REGIONS).reduce((s, p) => s + p.value, 0)).toBe(k.revenue);
  });

  it("monthly trend spans every month in range, including empty ones", () => {
    const pts = monthlyRevenue(fixture, "2025-01-01", "2025-04-30");
    expect(pts.map((p) => p.label)).toEqual(["2025-01", "2025-02", "2025-03", "2025-04"]);
    expect(pts.map((p) => p.value)).toEqual([300, 50, 150, 0]);
  });
});

describe("sorting and CSV", () => {
  it("sorts numerically and by text, both directions", () => {
    expect(sortOrders(fixture, { key: "revenue", dir: "desc" }).map((x) => x.id)).toEqual(["B", "D", "A", "C"]);
    expect(sortOrders(fixture, { key: "profit", dir: "asc" }).map((x) => x.id)).toEqual(["C", "A", "D", "B"]);
    expect(sortOrders(fixture, { key: "category", dir: "asc" })[0].category).toBe("Apparel");
  });

  it("exports a header plus one row per order with computed profit", () => {
    const lines = toCsv(fixture).split("\n");
    expect(lines).toHaveLength(5);
    expect(lines[0]).toBe("order_id,date,category,region,customer_id,revenue,cost,profit");
    expect(lines[1]).toBe("A,2025-01-10,Home,North,C1,100,60,40");
  });

  it("quotes cells containing commas or quotes", () => {
    const csv = toCsv([o("X", "2025-01-01", 'Home, "Deluxe"', "North", "C1", 10, 5)]);
    expect(csv.split("\n")[1]).toContain('"Home, ""Deluxe"""');
  });
});

describe("demo dataset", () => {
  it("is deterministic, bounded and valid", () => {
    expect(generateOrders()).toEqual(demoOrders);
    expect(demoOrders.length).toBe(600);
    expect(demoOrders.every((x) => x.date >= DATE_MIN && x.date <= DATE_MAX && x.revenue > 0 && x.cost > 0)).toBe(true);
    expect(computeKpis(demoOrders).margin).toBeGreaterThan(0);
  });
});
