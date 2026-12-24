export default function BarChart({ data, format, label }) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="flex h-56 items-end gap-2 sm:gap-4" role="img" aria-label={label}>
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center justify-end gap-1">
          <span className="text-[10px] text-gray-600 sm:text-xs">{format(d.value)}</span>
          <div
            className="w-full rounded-t bg-black"
            style={{ height: `${Math.max(2, Math.round((d.value / max) * 140))}px` }}
            title={`${d.label}: ${format(d.value)}`}
          />
          <span className="text-[10px] text-gray-500 sm:text-xs">{d.label}</span>
        </div>
      ))}
    </div>
  );
}