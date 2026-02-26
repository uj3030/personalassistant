"use client";

import { useMemo } from "react";
import { useAppState } from "@/components/AppStateProvider";

export default function DashboardPage() {
  const { tools, llmConfig, conversationsToday } = useAppState();
  const connectedTools = tools.filter((tool) => tool.connected).length;

  const chartBars = useMemo(() => [40, 60, 30, 70, 45, 55, 80], []);

  return (
    <div className="space-y-5">
      <section className="rounded-xl bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-bold">Welcome to your AI Assistant dashboard</h2>
        <p className="mt-2 text-slate-600">Monitor agents, tools, conversations, and model usage.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Total Agents" value="1" />
        <Card title="Connected Tools" value={String(connectedTools)} />
        <Card title="Conversations Today" value={String(conversationsToday)} />
        <Card title="Active Provider" value={llmConfig.provider} />
      </section>

      <section className="rounded-xl bg-white p-6 shadow-soft">
        <h3 className="mb-3 text-lg font-semibold">Usage (Mock Chart)</h3>
        <div className="flex h-44 items-end gap-2">
          {chartBars.map((bar, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-500 to-brand-200" style={{ height: `${bar}%` }} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-brand-700">{value}</p>
    </div>
  );
}
