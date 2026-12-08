/**
 * Charts for blog posts. Server-rendered HTML (no chart library, no client JS), so every value is in the page for
 * search engines. Same colours as the research charts: Evalezy red (#d61c28), blue (#2a78d6) for the teacher or
 * others, aqua (#1baf7a) as the third slot. Every chart has direct labels and a data table.
 */
import { DataTable, Figure } from "@/components/research/charts";

export const CHART = { evalezy: "#d61c28", blue: "#2a78d6", aqua: "#1baf7a", neutral: "#c9c2b0" } as const;

/** Figure from the research charts, with the blog prose list and paragraph styles switched off inside it. */
export function ChartFigure(props: React.ComponentProps<typeof Figure>) {
  return (
    <div className="[&_li]:!mt-0 [&_li]:!text-sm [&_p]:!mt-4 [&_p]:!text-xs [&_p]:!text-slate-500 [&_table]:!mt-0 [&_ul]:!mt-0 [&_ul]:!list-none [&_ul]:!pl-0">
      <Figure {...props} />
    </div>
  );
}

export { DataTable };

function Swatches({ items }: { items: { label: string; color: string }[] }) {
  return (
    <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-slate-600">
      {items.map((i) => (
        <li key={i.label} className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px]" style={{ backgroundColor: i.color }} aria-hidden="true" />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

/** One horizontal bar split into parts, with the count written in each part. */
export function SplitBar({ parts, ariaLabel }: { parts: { label: string; value: number; color: string; dark?: boolean }[]; ariaLabel: string }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  return (
    <div>
      <Swatches items={parts.map((p) => ({ label: `${p.label} (${p.value})`, color: p.color }))} />
      <div role="img" aria-label={ariaLabel} className="flex h-11 w-full gap-[2px] overflow-hidden rounded-lg">
        {parts.map((p) => (
          <span
            key={p.label}
            title={`${p.label}: ${p.value} of ${total}`}
            className={`grid place-items-center text-sm font-bold ${p.dark ? "text-ink" : "text-white"}`}
            style={{ flexGrow: p.value, flexBasis: 0, backgroundColor: p.color }}
          >
            {p.value}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two or more bars per row (e.g. by hand vs with AI), each with its value written beside it. */
export function PairedBars({
  rows,
  series,
  max,
  format,
  ariaLabel,
}: {
  rows: { label: string; values: number[] }[];
  series: { label: string; color: string }[];
  max: number;
  format: (v: number) => string;
  ariaLabel: string;
}) {
  return (
    <div>
      <Swatches items={series} />
      <ul aria-label={ariaLabel} className="space-y-4">
        {rows.map((r) => (
          <li key={r.label} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-3">
            <span className="font-medium text-ink sm:text-right">{r.label}</span>
            <span className="space-y-[2px]">
              {r.values.map((v, i) => (
                <span key={series[i].label} className="flex items-center gap-2" title={`${r.label}, ${series[i].label}: ${format(v)}`}>
                  <span className="h-3.5 rounded-r-[4px]" style={{ width: `${(v / max) * 74}%`, minWidth: 4, backgroundColor: series[i].color }} aria-hidden="true" />
                  <span className="whitespace-nowrap text-slate-600">{format(v)}</span>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A low-to-high band per row on one shared scale (e.g. monthly pay by city). */
export function RangeBars({
  rows,
  max,
  format,
  color = CHART.blue,
  ariaLabel,
}: {
  rows: { label: string; low: number; high: number }[];
  max: number;
  format: (v: number) => string;
  color?: string;
  ariaLabel: string;
}) {
  return (
    <ul aria-label={ariaLabel} className="space-y-3">
      {rows.map((r) => (
        <li key={r.label} className="grid gap-1 sm:grid-cols-[8rem_1fr_11rem] sm:items-center sm:gap-3">
          <span className="font-medium text-ink sm:text-right">{r.label}</span>
          <span className="relative block h-3.5 rounded-full bg-paper-2" aria-hidden="true">
            <span className="absolute inset-y-0 rounded-full" style={{ left: `${(r.low / max) * 100}%`, width: `${((r.high - r.low) / max) * 100}%`, backgroundColor: color }} />
          </span>
          <span className="whitespace-nowrap text-slate-600">{format(r.low)} to {format(r.high)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Gain or loss around zero, one row each: left of the line means the AI gave fewer marks than the teacher. */
export function GapBars({ rows, max, ariaLabel }: { rows: { label: string; gap: number; color: string; note: string }[]; max: number; ariaLabel: string }) {
  return (
    <ul aria-label={ariaLabel} className="space-y-1.5">
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[3rem_1fr_4rem] items-center gap-2" title={`${r.label}: ${r.note}`}>
          <span className="font-medium text-ink">{r.label}</span>
          <span className="relative block h-3.5" aria-hidden="true">
            <span className="absolute inset-y-[-3px] right-0 w-px bg-slate-300" />
            <span className="absolute inset-y-0 right-0 rounded-l-[4px]" style={{ width: `${(Math.abs(r.gap) / max) * 100}%`, backgroundColor: r.color }} />
          </span>
          <span className="text-right text-slate-600">−{Math.abs(r.gap)}</span>
        </li>
      ))}
    </ul>
  );
}
