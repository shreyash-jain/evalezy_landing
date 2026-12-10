"use client";

import { useState } from "react";

export interface EndpointRow { method: string; path: string; group: string; summary: string; href: string }

const METHOD_STYLE: Record<string, string> = {
  GET: "bg-ok-50 text-ok",
  POST: "bg-biro-50 text-biro",
  PUT: "bg-warn-50 text-warn",
  PATCH: "bg-warn-50 text-warn",
  DELETE: "bg-pen-50 text-pen-700",
};

/** Every call of the API, with group tabs. Each path links to its page in the API reference. */
export function EndpointTable({ rows, groups }: { rows: EndpointRow[]; groups: readonly string[] }) {
  const [g, setG] = useState("All");
  const shown = g === "All" ? rows : rows.filter((r) => r.group === g);
  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Endpoint groups" className="flex flex-wrap gap-1.5">
        {groups.map((x) => {
          const n = x === "All" ? rows.length : rows.filter((r) => r.group === x).length;
          if (n === 0) return null;
          return (
            <button key={x} type="button" role="tab" aria-selected={g === x} onClick={() => setG(x)} data-track="api_group_tab"
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${g === x ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-3 hover:border-ink"}`}>
              {x} <span className={g === x ? "text-white/70" : "text-slate-400"}>{n}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[44rem] text-left">
          <thead className="bg-paper-2 text-sm text-ink">
            <tr>
              <th className="px-5 py-3 font-semibold">Method</th>
              <th className="px-5 py-3 font-semibold">Path</th>
              <th className="px-5 py-3 font-semibold">What it does</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((e) => (
              <tr key={e.method + e.path} className="border-t border-line align-top">
                <td className="px-5 py-3.5"><span className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold ${METHOD_STYLE[e.method]}`}>{e.method}</span></td>
                <td className="whitespace-nowrap px-5 py-3.5 font-mono text-sm"><a href={e.href} className="text-ink underline decoration-line underline-offset-4 hover:decoration-pen" data-track="open_docs">{e.path}</a></td>
                <td className="px-5 py-3.5 text-sm leading-relaxed text-slate-600">{e.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
