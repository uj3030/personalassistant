import { LlmProviderName } from "@/components/AppStateProvider";

type LlmConfig = {
  provider: LlmProviderName;
  openaiKey?: string;
  openaiModel?: string;
  openrouterKey?: string;
  openrouterBaseUrl?: string;
  openrouterModel?: string;
  ollamaBaseUrl?: string;
  ollamaModel?: string;
};

export async function getAiResponse(prompt: string, config: LlmConfig): Promise<string> {
  if (config.provider === "Mock AI") {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return "This is a simulated AI response for demo.";
  }

  if (config.provider === "OpenAI") {
    if (!config.openaiKey) throw new Error("Please configure LLM provider");
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.openaiKey}`
      },
      body: JSON.stringify({
        model: config.openaiModel || "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content || "No response.";
  }

  if (config.provider === "OpenRouter") {
    if (!config.openrouterKey) throw new Error("Please configure LLM provider");
    const response = await fetch(`${config.openrouterBaseUrl || "https://openrouter.ai/api/v1"}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.openrouterKey}`
      },
      body: JSON.stringify({
        model: config.openrouterModel || "openrouter/auto",
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content || "No response.";
  }

  if (config.provider === "Ollama") {
    const response = await fetch(`${config.ollamaBaseUrl || "http://localhost:11434"}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: config.ollamaModel || "llama3", prompt, stream: false })
    });
    const data = (await response.json()) as { response?: string };
    return data.response || "No response.";
  }

  throw new Error("Please configure LLM provider");
}
