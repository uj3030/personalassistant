"use client";

import { useRouter } from "next/navigation";
import { useAppState } from "@/components/AppStateProvider";

export default function Topbar() {
  const router = useRouter();
  const { llmConfig } = useAppState();
  const userEmail = typeof window !== "undefined" ? localStorage.getItem("assistant-user") : "";

  const logout = () => {
    localStorage.removeItem("assistant-session");
    localStorage.removeItem("assistant-user");
    router.replace("/login");
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-soft">
      <div>
        <p className="text-sm text-slate-600">{userEmail || "admin@example.com"}</p>
        <p className="text-xs text-slate-400">Active Provider: {llmConfig.provider}</p>
      </div>
      <button
        onClick={logout}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Logout
      </button>
    </header>
  );
}
