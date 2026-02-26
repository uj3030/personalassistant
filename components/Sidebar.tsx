"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Brain, LayoutDashboard, Logs, Plug, Settings, UserCog, Wrench } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/agents", label: "Agents", icon: UserCog },
  { href: "/agent-studio", label: "Agent Studio", icon: Brain },
  { href: "/tools", label: "Tools", icon: Plug },
  { href: "/llm-settings", label: "LLM Settings", icon: Wrench },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/activity-logs", label: "Activity Logs", icon: Logs },
  { href: "/settings", label: "Settings", icon: Settings }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full max-w-xs border-r border-slate-200 bg-white/80 p-5 backdrop-blur-sm">
      <h1 className="mb-6 text-xl font-bold text-brand-700">Personal AI Assistant</h1>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition ${
                active ? "bg-brand-100 text-brand-700" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
