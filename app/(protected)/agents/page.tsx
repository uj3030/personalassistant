"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppStateProvider";

export default function AgentsPage() {
  const { agentDraft } = useAppState();

  return (
    <div className="space-y-5">
      <section className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <div>
          <h2 className="text-xl font-bold">Agents</h2>
          <p className="text-sm text-slate-500">Manage your assistants and quickly jump into Agent Studio.</p>
        </div>
        <Link href="/agent-studio" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white">
          Create New Agent
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="font-semibold">{agentDraft.name || "Untitled Agent"}</h3>
          <p className="mt-1 line-clamp-3 text-sm text-slate-500">{agentDraft.prompt}</p>
          <p className="mt-3 text-xs text-slate-400">Model: {agentDraft.model}</p>
          <p className="text-xs text-slate-400">Enabled tools: {agentDraft.enabledTools.length}</p>
          <Link href="/agent-studio" className="mt-3 inline-block rounded-lg border border-slate-300 px-3 py-1 text-xs">
            Edit in Studio
          </Link>
        </article>
      </section>
    </div>
  );
}
