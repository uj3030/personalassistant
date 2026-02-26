import { ReactNode } from "react";

export function Badge({ children, connected }: { children: ReactNode; connected?: boolean }) {
  return (
    <span className={`rounded-full px-2 py-1 text-xs ${connected ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
      {children}
    </span>
  );
}
