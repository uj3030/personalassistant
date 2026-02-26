"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type ToolItem = {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  connected: boolean;
};

export type LlmProviderName = "OpenAI" | "OpenRouter" | "Ollama" | "Azure OpenAI" | "Mock AI";

type LlmConfig = {
  provider: LlmProviderName;
  openaiKey?: string;
  openaiModel?: string;
  openrouterKey?: string;
  openrouterBaseUrl?: string;
  openrouterModel?: string;
  ollamaBaseUrl?: string;
  ollamaModel?: string;
  azureKey?: string;
};

type AgentStudioDraft = {
  name: string;
  prompt: string;
  model: string;
  enabledTools: string[];
};

type AppState = {
  tools: ToolItem[];
  setTools: (tools: ToolItem[]) => void;
  llmConfig: LlmConfig;
  setLlmConfig: (cfg: LlmConfig) => void;
  conversationsToday: number;
  bumpConversations: () => void;
  agentDraft: AgentStudioDraft;
  setAgentDraft: (draft: AgentStudioDraft) => void;
};

const defaultTools: ToolItem[] = [
  { id: "gmail", name: "Gmail", description: "Read and organize emails.", permissions: ["Read inbox", "Send drafts"], connected: false },
  { id: "outlook", name: "Outlook", description: "Manage Microsoft mailbox.", permissions: ["Read mail", "Write drafts"], connected: false },
  { id: "whatsapp", name: "WhatsApp Business", description: "Automate business responses.", permissions: ["Read messages", "Send messages"], connected: false },
  { id: "slack", name: "Slack", description: "Summarize and post updates.", permissions: ["Read channels", "Post messages"], connected: false },
  { id: "calendar", name: "Google Calendar", description: "Create and manage events.", permissions: ["Read events", "Create events"], connected: false },
  { id: "notion", name: "Notion", description: "Read and update workspace docs.", permissions: ["Read pages", "Update content"], connected: false },
  { id: "webhooks", name: "Webhooks", description: "Trigger external systems.", permissions: ["Send requests"], connected: false }
];

const defaultLlmConfig: LlmConfig = {
  provider: "Mock AI",
  openaiModel: "gpt-4o-mini",
  openrouterBaseUrl: "https://openrouter.ai/api/v1",
  openrouterModel: "openrouter/auto",
  ollamaBaseUrl: "http://localhost:11434",
  ollamaModel: "llama3"
};

const defaultAgentDraft: AgentStudioDraft = {
  name: "",
  prompt: "You are a helpful AI assistant.",
  model: "gpt-4o-mini",
  enabledTools: []
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [tools, setToolsState] = useState<ToolItem[]>(defaultTools);
  const [llmConfig, setLlmConfigState] = useState<LlmConfig>(defaultLlmConfig);
  const [conversationsToday, setConversationsToday] = useState(0);
  const [agentDraft, setAgentDraftState] = useState<AgentStudioDraft>(defaultAgentDraft);

  useEffect(() => {
    const toolsSaved = localStorage.getItem("saas-tools");
    const llmSaved = localStorage.getItem("saas-llm");
    const convSaved = localStorage.getItem("saas-conversations");
    const draftSaved = localStorage.getItem("saas-agent-draft");

    if (toolsSaved) setToolsState(JSON.parse(toolsSaved) as ToolItem[]);
    if (llmSaved) setLlmConfigState(JSON.parse(llmSaved) as LlmConfig);
    if (convSaved) setConversationsToday(Number(convSaved));
    if (draftSaved) setAgentDraftState(JSON.parse(draftSaved) as AgentStudioDraft);
  }, []);

  const setTools = (next: ToolItem[]) => {
    setToolsState(next);
    localStorage.setItem("saas-tools", JSON.stringify(next));
  };

  const setLlmConfig = (cfg: LlmConfig) => {
    setLlmConfigState(cfg);
    localStorage.setItem("saas-llm", JSON.stringify(cfg));
  };

  const bumpConversations = () => {
    setConversationsToday((value) => {
      const next = value + 1;
      localStorage.setItem("saas-conversations", String(next));
      return next;
    });
  };

  const setAgentDraft = (draft: AgentStudioDraft) => {
    setAgentDraftState(draft);
    localStorage.setItem("saas-agent-draft", JSON.stringify(draft));
  };

  const value = useMemo(
    () => ({ tools, setTools, llmConfig, setLlmConfig, conversationsToday, bumpConversations, agentDraft, setAgentDraft }),
    [tools, llmConfig, conversationsToday, agentDraft]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}
