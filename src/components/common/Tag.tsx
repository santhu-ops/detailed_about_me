export function TagList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-x-2 gap-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-ui border border-line bg-white px-2.5 py-1 text-xs font-semibold text-ink"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
