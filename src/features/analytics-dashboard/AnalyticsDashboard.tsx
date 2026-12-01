import { ArrowDown, ArrowUp, Download, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { BarList, TrendChart } from "./Charts";
import { CATEGORIES, DATE_MAX, DATE_MIN, REGIONS, demoOrders } from "./data";
import {
  computeKpis,
  filterOrders,
  formatMoney,
  formatPct,
  monthlyRevenue,
  profitOf,
  revenueBy,
  sortOrders,
  toCsv,
  type Filters,
  type Sort,
  type SortKey,
} from "./logic";

const defaultFilters: Filters = { from: DATE_MIN, to: DATE_MAX, category: "all", region: "all" };
const PAGE = 10;

const field = "min-h-11 w-full rounded-ui border border-line bg-white px-3 text-sm text-ink";

function Kpi({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className={`rounded-card p-4 ${tone}`}>
      <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 text-2xl font-extrabold text-ink">{value}</p>
    </div>
  );
}

const columns: { key: SortKey; label: string; numeric?: boolean }[] = [
  { key: "id", label: "Order" },
  { key: "date", label: "Date" },
  { key: "category", label: "Category" },
  { key: "region", label: "Region" },
  { key: "revenue", label: "Revenue", numeric: true },
  { key: "profit", label: "Profit", numeric: true },
];

export function AnalyticsDashboard() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [sort, setSort] = useState<Sort>({ key: "date", dir: "desc" });
  const [showAll, setShowAll] = useState(false);

  const rows = useMemo(() => filterOrders(demoOrders, filters), [filters]);
  const kpis = useMemo(() => computeKpis(rows), [rows]);
  const trend = useMemo(() => monthlyRevenue(rows, filters.from, filters.to), [rows, filters.from, filters.to]);
  const byCategory = useMemo(() => revenueBy(rows, "category", CATEGORIES), [rows]);
  const byRegion = useMemo(() => revenueBy(rows, "region", REGIONS), [rows]);
  const sorted = useMemo(() => sortOrders(rows, sort), [rows, sort]);
  const visible = showAll ? sorted : sorted.slice(0, PAGE);
  const invalidRange = filters.from > filters.to;
  const isDefault = JSON.stringify(filters) === JSON.stringify(defaultFilters);

  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(sorted)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "demo-sales-export.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const toggleSort = (key: SortKey) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "revenue" || key === "profit" ? "desc" : "asc" }));

  return (
    <div className="space-y-6">
      <p className="rounded-ui bg-mint px-4 py-2 text-sm font-semibold text-ink">
        Demonstration data: {demoOrders.length} fictional orders generated for this portfolio. No real business or client data.
      </p>

      <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto] lg:items-end" onSubmit={(e) => e.preventDefault()} aria-label="Dashboard filters">
        <label className="text-xs font-bold text-ink">
          From
          <input type="date" className={`${field} mt-1`} value={filters.from} min={DATE_MIN} max={DATE_MAX} onChange={(e) => set({ from: e.target.value })} />
        </label>
        <label className="text-xs font-bold text-ink">
          To
          <input type="date" className={`${field} mt-1`} value={filters.to} min={DATE_MIN} max={DATE_MAX} onChange={(e) => set({ to: e.target.value })} />
        </label>
        <label className="text-xs font-bold text-ink">
          Category
          <select className={`${field} mt-1`} value={filters.category} onChange={(e) => set({ category: e.target.value })}>
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-ink">
          Region
          <select className={`${field} mt-1`} value={filters.region} onChange={(e) => set({ region: e.target.value })}>
            <option value="all">All regions</option>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => { setFilters(defaultFilters); setShowAll(false); }} disabled={isDefault} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-ui border border-line bg-white px-4 text-sm font-bold text-ink enabled:hover:border-brand enabled:hover:text-brand disabled:opacity-50">
          <RotateCcw className="size-4" aria-hidden="true" /> Reset filters
        </button>
      </form>

      {invalidRange && (
        <p role="alert" className="rounded-ui bg-peach px-4 py-2 text-sm font-semibold text-ink">
          The start date is after the end date, so no orders match. Adjust the range.
        </p>
      )}

      <div aria-live="polite" className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Revenue" value={formatMoney(kpis.revenue)} tone="bg-lavender" />
        <Kpi label="Orders" value={kpis.orders.toLocaleString("en-US")} tone="bg-sky" />
        <Kpi label="Customers" value={kpis.customers.toLocaleString("en-US")} tone="bg-mint" />
        <Kpi label="Profit" value={formatMoney(kpis.profit)} tone="bg-peach" />
        <Kpi label="Profit margin" value={formatPct(kpis.margin)} tone="bg-pink" />
      </div>

      <section className="rounded-card border border-line bg-white p-5" aria-label="Revenue trend">
        <h4 className="mb-3 text-base">Revenue trend</h4>
        {trend.length ? <TrendChart points={trend} /> : <p className="text-sm">No months in the selected range.</p>}
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-card border border-line bg-white p-5" aria-label="Category performance">
          <h4 className="mb-3 text-base">Category performance</h4>
          <BarList title="Revenue by category" points={byCategory} color="#6D28D9" />
        </section>
        <section className="rounded-card border border-line bg-white p-5" aria-label="Regional performance">
          <h4 className="mb-3 text-base">Regional performance</h4>
          <BarList title="Revenue by region" points={byRegion} color="#047857" />
        </section>
      </div>

      <section className="rounded-card border border-line bg-white p-5" aria-label="Orders table">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-base">
            Orders <span className="text-sm font-medium text-muted">({rows.length} matching)</span>
          </h4>
          <button type="button" onClick={exportCsv} disabled={rows.length === 0} className="inline-flex min-h-11 items-center gap-2 rounded-ui bg-brand px-4 text-sm font-bold text-white enabled:hover:bg-brand-hover disabled:opacity-50">
            <Download className="size-4" aria-hidden="true" /> Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                {columns.map((c) => (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={sort.key === c.key ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    className={`py-2 ${c.numeric ? "text-right" : ""}`}
                  >
                    <button type="button" onClick={() => toggleSort(c.key)} className="inline-flex min-h-9 items-center gap-1 font-extrabold text-ink hover:text-brand">
                      {c.label}
                      {sort.key === c.key && (sort.dir === "asc" ? <ArrowUp className="size-3.5" aria-hidden="true" /> : <ArrowDown className="size-3.5" aria-hidden="true" />)}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((o) => (
                <tr key={o.id} className="border-b border-line">
                  <td className="py-2 font-semibold text-ink">{o.id}</td>
                  <td>{o.date}</td>
                  <td>{o.category}</td>
                  <td>{o.region}</td>
                  <td className="text-right">{formatMoney(o.revenue)}</td>
                  <td className="text-right">{formatMoney(profitOf(o))}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center">
                    No orders match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {rows.length > PAGE && (
          <button type="button" onClick={() => setShowAll((v) => !v)} className="mt-3 min-h-11 text-sm font-bold text-brand hover:text-brand-hover">
            {showAll ? "Show first 10" : `Show all ${rows.length}`}
          </button>
        )}
      </section>
    </div>
  );
}
