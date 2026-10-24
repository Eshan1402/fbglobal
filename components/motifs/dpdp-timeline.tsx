import { dpdpDates } from "@/config/dpdp";

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/** Key dates on a proportional axis with a "today" marker. Server component: today is computed per request. */
export function DpdpTimeline({
  tone = "paper",
  compact = false,
}: {
  tone?: "paper" | "band";
  compact?: boolean;
}) {
  const items = compact ? dpdpDates.items.slice(1) : dpdpDates.items;
  const t = (iso: string) => new Date(`${iso}T00:00:00Z`).getTime();
  // eslint-disable-next-line react-hooks/purity -- server component rendered per request; "today" must be current
  const now = Date.now();
  const n = items.length;
  // Dates sit at equal intervals (labels never collide); "today" is interpolated within its segment.
  const nextIndex = items.findIndex((i) => t(i.date) > now);
  const todayPct = (() => {
    if (nextIndex === -1) return 100;
    if (nextIndex === 0) return 0;
    const a = t(items[nextIndex - 1]!.date);
    const b = t(items[nextIndex]!.date);
    return ((nextIndex - 1 + (now - a) / (b - a)) / (n - 1)) * 100;
  })();
  const pos = (i: number) => (i / (n - 1)) * 100;
  const muted = tone === "band" ? "text-on-band-muted" : "text-muted";
  const accent = tone === "band" ? "font-medium text-on-band" : "font-medium text-ink";
  const line = tone === "band" ? "bg-band-line" : "bg-line";
  const dot = tone === "band" ? "bg-band-signal" : "bg-signal";
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <figure className="col-span-full">
      {/* desktop: proportional horizontal axis */}
      <div className="relative hidden h-56 md:block">
        <div className={`absolute inset-x-0 top-16 h-px ${line}`} />
        <div
          className={`absolute top-16 left-0 h-[2px] -translate-y-px ${dot}`}
          style={{ width: `${todayPct}%` }}
        />
        <div
          className="absolute top-0 -translate-x-1/2 text-center"
          style={{ left: `${todayPct}%` }}
        >
          <p className={`label ${accent}`}>You are here</p>
          <p className={`mt-1 font-mono text-xs tabular ${muted}`}>{today}</p>
          <span className={`mx-auto mt-2 block h-4 w-px ${dot}`} />
          <span className={`mx-auto block size-3 rounded-full ${dot} ring-4 ring-current/10`} />
        </div>
        {items.map((it, i) => {
          const left = pos(i);
          const align =
            i === 0
              ? "translate-x-0 text-left"
              : i === items.length - 1
                ? "-translate-x-full text-right"
                : "-translate-x-1/2 text-center";
          return (
            <div
              key={it.date}
              className={`absolute top-[3.75rem] ${compact ? "w-44" : "w-56"} ${align}`}
              style={{ left: `${left}%` }}
            >
              <span
                className={`block size-2.5 rounded-full border ${tone === "band" ? "border-on-band bg-band" : "border-ink bg-bg"} ${i === 0 ? "" : i === items.length - 1 ? "ml-auto" : "mx-auto"}`}
              />
              <p className={`mt-4 font-mono text-sm tabular ${t(it.date) <= now ? muted : accent}`}>
                {fmt(it.date)}
              </p>
              <p className="mt-1 font-medium">{it.title}</p>
              {!compact && <p className={`mt-1 text-sm ${muted}`}>{it.body}</p>}
            </div>
          );
        })}
      </div>

      {/* mobile: vertical list with the marker inserted before the next date */}
      <ol
        className={`relative grid gap-7 border-l pl-6 md:hidden ${tone === "band" ? "border-band-line" : "border-line"}`}
      >
        {items.map((it, i) => (
          <li key={it.date} className="relative">
            {i === nextIndex && (
              <p className={`mb-7 -ml-[1.85rem] flex items-center gap-3 ${accent}`}>
                <span className={`size-3 rounded-full ${dot}`} />
                <span className="label">You are here · {today}</span>
              </p>
            )}
            <span
              className={`absolute -left-[1.85rem] mt-1.5 size-2.5 rounded-full border ${tone === "band" ? "border-on-band bg-band" : "border-ink bg-bg"} ${i === nextIndex ? "top-[3.25rem]" : "top-0"}`}
            />
            <p className={`font-mono text-sm tabular ${t(it.date) <= now ? muted : accent}`}>
              {fmt(it.date)}
            </p>
            <p className="mt-1 font-medium">{it.title}</p>
            {!compact && <p className={`mt-1 text-sm ${muted}`}>{it.body}</p>}
          </li>
        ))}
      </ol>

      <figcaption className={`mt-8 text-sm ${muted}`}>
        Dates as of {fmt(dpdpDates.asOf)}, the date of publishing. {dpdpDates.penaltyNote}
      </figcaption>
    </figure>
  );
}
