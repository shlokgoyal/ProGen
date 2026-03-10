"use client";

import { useState } from "react";

import { PageHeader } from "@/components/page-header";
import { api } from "@/lib/api";

export default function PromptPlaygroundPage() {
  const [promptId, setPromptId] = useState("");
  const [promptVersionId, setPromptVersionId] = useState("");
  const [userInput, setUserInput] = useState("");
  const [result, setResult] = useState<string>("");

  const onRun = async () => {
    const response = await api.compareRun({
      promptId,
      promptVersionId,
      userInput,
      models: [
        { provider: "local", model: "local-deterministic-v1" },
        { provider: "openai", model: "gpt-4.1-mini" }
      ]
    });

    setResult(JSON.stringify(response, null, 2));
  };

  return (
    <div>
      <PageHeader
        title="Prompt Playground"
        subtitle="Run prompt versions across model providers and compare outputs."
      />

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Prompt ID" value={promptId} onChange={(event) => setPromptId(event.target.value)} />
          <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Prompt Version ID" value={promptVersionId} onChange={(event) => setPromptVersionId(event.target.value)} />
          <textarea className="h-44 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Enter user input to test against selected prompt version" value={userInput} onChange={(event) => setUserInput(event.target.value)} />
          <button className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white" onClick={onRun}>
            Run Comparison
          </button>
          <p className="text-xs text-slate-500">OpenAI provider requires `OPENAI_API_KEY` in backend environment.</p>
        </div>

        <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 text-xs text-slate-200">{result || "Run results will render here."}</pre>
      </section>
    </div>
  );
}
