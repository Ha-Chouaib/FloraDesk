import React from "react";
import type { KpiItem, KpiIconKey } from "../../../Types/Plants.types";

interface StatCardProps {
  StatData: KpiItem | undefined;
}

const KPI_ICONS: Record<KpiIconKey, React.ReactNode> = {
  plants: (
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </svg>
  ),
  boxes: (
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  ),
  value: (
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <circle cx="8" cy="8" r="6" />
      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
      <path d="M7 6h1v4" />
      <path d="m16.71 13.88.7.71-2.82 2.82" />
    </svg>
  ),
  alert: (
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
};

export default function StatCard({ StatData }: StatCardProps) {
  if (!StatData) {
    return (
      <div className="flex min-h-32 min-w-56 max-w-xs animate-pulse items-center gap-4 rounded-2xl border border-gray-200/80 bg-white/70 p-5 shadow-md">
        <div className="h-14 w-14 shrink-0 rounded-xl bg-gray-200" />
        <div className="flex flex-1 flex-col gap-2">
          <div className="h-3 w-24 rounded bg-gray-200" />
          <div className="h-8 w-16 rounded bg-gray-300" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative flex min-h-32 min-w-56  items-center gap-4 overflow-hidden rounded-2xl border bg-linear-to-br p-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${StatData.cardStyle}`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/30 blur-2xl transition-opacity group-hover:opacity-100" />

      <figure
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/60 bg-linear-to-br shadow-md transition-transform duration-300 group-hover:scale-105 ${StatData.iconWrapperStyle}`}
      >
        {KPI_ICONS[StatData.iconKey]}
      </figure>

      <div className="flex flex-col">
        <span className={`text-xs font-semibold uppercase tracking-wider ${StatData.labelStyle}`}>
          {StatData.label}
        </span>
        <strong className={`mt-0.5 text-3xl font-black tracking-tight sm:text-4xl ${StatData.valueStyle}`}>
          {StatData.value}
        </strong>
      </div>
    </div>
  );
}
