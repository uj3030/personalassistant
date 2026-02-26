"use client";

import { Brain } from "lucide-react";
import { useAppState } from "@/components/AppStateProvider";
import { useToast } from "@/components/ToastProvider";

const providers = ["OpenAI", "OpenRouter", "Ollama", "Azure OpenAI", "Mock AI"] as const;

export default function LlmSettingsPage() {
  const { llmConfig, setLlmConfig } = useAppState();
  const { showToast } = useToast();

  const update = (patch: Record<string, string>) => {
    setLlmConfig({ ...llmConfig, ...patch });
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <Brain className="text-brand-600" size={20} />
        <h2 className="text-xl font-bold">LLM Settings</h2>
      </div>

      <label className="mb-2 block text-sm font-medium">Provider</label>
      <select
        value={llmConfig.provider}
        onChange={(event) => update({ provider: event.target.value })}
        className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2"
      >
        {providers.map((provider) => (
          <option key={provider}>{provider}</option>
        ))}
      </select>

      <div className="mt-6 grid max-w-2xl gap-3">
        {llmConfig.provider === "OpenAI" ? (
          <>
            <input
              placeholder="OpenAI API Key"
              value={llmConfig.openaiKey || ""}
              onChange={(event) => update({ openaiKey: event.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            />
            <select
              value={llmConfig.openaiModel || "gpt-4o-mini"}
              onChange={(event) => update({ openaiModel: event.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            >
              <option value="gpt-4o">gpt-4o</option>
              <option value="gpt-4o-mini">gpt-4o-mini</option>
            </select>
          </>
        ) : null}

        {llmConfig.provider === "OpenRouter" ? (
          <>
            <input
              placeholder="OpenRouter API Key"
              value={llmConfig.openrouterKey || ""}
              onChange={(event) => update({ openrouterKey: event.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            />
            <input
              placeholder="Base URL"
              value={llmConfig.openrouterBaseUrl || "https://openrouter.ai/api/v1"}
              onChange={(event) => update({ openrouterBaseUrl: event.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            />
            <select
              value={llmConfig.openrouterModel || "openrouter/auto"}
              onChange={(event) => update({ openrouterModel: event.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            >
              <option value="openrouter/auto">openrouter/auto</option>
              <option value="mistralai/mistral-7b-instruct">mistralai/mistral-7b-instruct</option>
              <option value="meta-llama/llama-3-8b-instruct">meta-llama/llama-3-8b-instruct</option>
            </select>
          </>
        ) : null}

        {llmConfig.provider === "Ollama" ? (
          <>
            <input
              placeholder="Base URL"
              value={llmConfig.ollamaBaseUrl || "http://localhost:11434"}
              onChange={(event) => update({ ollamaBaseUrl: event.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            />
            <input
              placeholder="Model name"
              value={llmConfig.ollamaModel || "llama3"}
              onChange={(event) => update({ ollamaModel: event.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2"
            />
          </>
        ) : null}

        {llmConfig.provider === "Azure OpenAI" ? (
          <input
            placeholder="Azure OpenAI API Key (optional demo field)"
            value={llmConfig.azureKey || ""}
            onChange={(event) => update({ azureKey: event.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        ) : null}

        {llmConfig.provider === "Mock AI" ? (
          <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">No configuration required. Demo mode enabled.</p>
        ) : null}
      </div>

      <button
        onClick={() => showToast("LLM configuration saved")}
        className="mt-5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white"
      >
        Save Settings
      </button>
    </div>
  );
}
