"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAppState } from "@/components/AppStateProvider";
import { useToast } from "@/components/ToastProvider";
import { getAiResponse } from "@/lib/ai-client";

type Msg = { role: "user" | "assistant"; text: string };

export default function AgentStudioPage() {
  const { tools, llmConfig, bumpConversations, agentDraft, setAgentDraft } = useAppState();
  const { showToast } = useToast();
  const connectedTools = tools.filter((tool) => tool.connected);

  const [chatInput, setChatInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!chatInput.trim()) return;

    if (["OpenAI", "OpenRouter"].includes(llmConfig.provider) && !llmConfig.openaiKey && !llmConfig.openrouterKey) {
      showToast("Please configure LLM provider");
      return;
    }

    const userMessage = chatInput;
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setChatInput("");
    setLoading(true);

    try {
      const response = await getAiResponse(`${agentDraft.prompt}\n\nUser: ${userMessage}`, llmConfig);
      setMessages((prev) => [...prev, { role: "assistant", text: response }]);
      bumpConversations();
    } catch {
      showToast("Please configure LLM provider");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-bold">Agent Studio</h2>
        <p className="mb-4 text-sm text-slate-500">Configure your agent and test instantly.</p>

        <div className="grid gap-3">
          <input
            placeholder="Agent name"
            value={agentDraft.name}
            onChange={(event) => setAgentDraft({ ...agentDraft, name: event.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
          <textarea
            placeholder="System prompt"
            value={agentDraft.prompt}
            onChange={(event) => setAgentDraft({ ...agentDraft, prompt: event.target.value })}
            className="h-32 rounded-lg border border-slate-300 px-3 py-2"
          />
          <select
            value={agentDraft.model}
            onChange={(event) => setAgentDraft({ ...agentDraft, model: event.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2"
          >
            <option value="gpt-4o-mini">gpt-4o-mini</option>
            <option value="gpt-4o">gpt-4o</option>
            <option value="mistral-7b">mistral-7b</option>
          </select>

          <div className="rounded-lg border border-slate-200 p-3">
            <p className="mb-2 text-sm font-medium">Enabled tools</p>
            <div className="flex flex-wrap gap-2">
              {connectedTools.length === 0 ? <p className="text-sm text-slate-500">No connected tools yet.</p> : null}
              {connectedTools.map((tool) => {
                const enabled = agentDraft.enabledTools.includes(tool.id);
                return (
                  <button
                    key={tool.id}
                    onClick={() =>
                      setAgentDraft({
                        ...agentDraft,
                        enabledTools: enabled
                          ? agentDraft.enabledTools.filter((item) => item !== tool.id)
                          : [...agentDraft.enabledTools, tool.id]
                      })
                    }
                    className={`rounded-full px-3 py-1 text-xs ${enabled ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"}`}
                  >
                    {tool.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="flex h-[620px] flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-semibold">Live Test Chat</h3>
        <div className="mt-3 flex-1 space-y-2 overflow-y-auto rounded-lg bg-slate-50 p-3">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                message.role === "user" ? "ml-auto bg-brand-600 text-white" : "bg-white text-slate-800"
              }`}
            >
              {message.text}
            </div>
          ))}

          <AnimatePresence>
            {loading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm text-slate-600"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
                Generating response...
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <form onSubmit={send} className="mt-3 flex gap-2">
          <input
            value={chatInput}
            onChange={(event) => setChatInput(event.target.value)}
            placeholder="Ask your agent..."
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2"
          />
          <button type="submit" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white">
            Send
          </button>
        </form>
      </section>
    </div>
  );
}
