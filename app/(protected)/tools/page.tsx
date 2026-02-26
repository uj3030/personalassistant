"use client";

import { ComponentType, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Mail, MessageCircle, NotepadText, Plug, Slack } from "lucide-react";
import { useAppState } from "@/components/AppStateProvider";
import { useToast } from "@/components/ToastProvider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const iconMap: Record<string, ComponentType<{ size?: number }>> = {
  gmail: Mail,
  outlook: Mail,
  whatsapp: MessageCircle,
  slack: Slack,
  calendar: Calendar,
  notion: NotepadText,
  webhooks: Plug
};

export default function ToolsPage() {
  const { tools, setTools } = useAppState();
  const { showToast } = useToast();
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [secret, setSecret] = useState("");

  const selectedTool = useMemo(() => tools.find((tool) => tool.id === selectedToolId), [tools, selectedToolId]);

  const connect = () => {
    if (!selectedTool) return;
    const next = tools.map((tool) => (tool.id === selectedTool.id ? { ...tool, connected: true } : tool));
    setTools(next);
    setSelectedToolId(null);
    setEmail("");
    setSecret("");
    showToast(`${selectedTool.name} connected successfully`);
  };

  return (
    <div className="space-y-5">
      <section>
        <h2 className="text-xl font-bold">Tools & Integrations</h2>
        <p className="text-sm text-slate-500">Connect your tools with popup-based simulated authorization.</p>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => {
          const Icon = iconMap[tool.id] || Plug;
          return (
            <motion.div key={tool.id} whileHover={{ y: -4 }}><Card className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon size={18} className="text-brand-600" />
                  <h3 className="font-semibold">{tool.name}</h3>
                </div>
                <Badge connected={tool.connected}>{tool.connected ? "Connected" : "Not Connected"}</Badge>
              </div>
              <CardContent><p className="mt-2 text-sm text-slate-500">{tool.description}</p></CardContent>
              <button
                onClick={() => setSelectedToolId(tool.id)}
                className="mt-4 rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
              >
                {tool.connected ? "Reconnect" : "Connect"}
              </button>
            </Card></motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedTool ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            >
              <h3 className="text-lg font-semibold">Connect {selectedTool.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{selectedTool.description}</p>
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
                <p className="font-medium">Required permissions</p>
                <ul className="mt-1 list-inside list-disc text-slate-600">
                  {selectedTool.permissions.map((permission) => (
                    <li key={permission}>{permission}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 grid gap-3">
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email"
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <input
                  value={secret}
                  onChange={(event) => setSecret(event.target.value)}
                  placeholder="App Password / OAuth Token"
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button onClick={() => setSelectedToolId(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm">
                  Cancel
                </button>
                <button onClick={connect} className="rounded-lg bg-brand-600 px-4 py-2 text-sm text-white">
                  Connect
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
