"use client";

import { useState } from "react";

import { PageHeader } from "@/components/page-header";
import { api } from "@/lib/api";

export default function PromptOptimizerPage() {
  const [promptId, setPromptId] = useState("");
  const [objective, setObjective] = useState("Increase determinism and reduce hallucination risk");
  const [prompt, setPrompt] = useState("Role Definition\nYou are a data analyst...\nTask Instructions\nSummarize quarterly report findings...");
  const [result, setResult] = useState("");
  const [changes, setChanges] = useState<string[]>([]);

  const onOptimize = async () => {
    if (!promptId) {
      alert("Provide a prompt ID from Saved Prompts first.");
      return;
    }

    const response = await api.optimizePrompt(promptId, {
      prompt,
      objective
    });

    const optimized = response.optimized as { optimizedPrompt: string; changes: string[] };
    setResult(optimized.optimizedPrompt);
    setChanges(optimized.changes);
  };

  return (
    <div>
      <PageHeader title="Prompt Optimizer" subtitle="Improve existing prompt versions with deterministic upgrades." />

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Prompt ID" value={promptId} onChange={(event) => setPromptId(event.target.value)} />
          <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Optimization objective" value={objective} onChange={(event) => setObjective(event.target.value)} />
          <textarea className="h-[420px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={prompt} onChange={(event) => setPrompt(event.target.value)} />
          <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white" onClick={onOptimize}>
            Optimize Prompt
          </button>
        </section>

        <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Optimized Output</h3>
          <pre className="max-h-[360px] overflow-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-4 text-xs text-slate-200">{result || "Optimization output will appear here."}</pre>
          <div>
            <h4 className="mb-2 text-sm font-semibold text-slate-700">Applied Changes</h4>
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
              {changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
