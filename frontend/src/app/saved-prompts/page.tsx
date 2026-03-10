"use client";

import { useEffect, useState } from "react";

import { PageHeader } from "@/components/page-header";
import { api } from "@/lib/api";
import { ExportFormat, PromptRecord, PromptScore } from "@/lib/types";

export default function SavedPromptsPage() {
  const [prompts, setPrompts] = useState<PromptRecord[]>([]);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptRecord | null>(null);
  const [score, setScore] = useState<PromptScore | null>(null);

  const loadPrompts = async () => {
    const data = await api.getPrompts();
    setPrompts(data);
    setSelectedPrompt(data[0] ?? null);
  };

  useEffect(() => {
    void loadPrompts();
  }, []);

  const onScore = async () => {
    if (!selectedPrompt?.versions[0]) {
      return;
    }

    const response = await api.scorePrompt({
      promptVersionId: selectedPrompt.versions[0].id,
      prompt: selectedPrompt.versions[0].compiledPrompt
    });

    setScore(response.score);
  };

  const onExport = async (format: ExportFormat) => {
    if (!selectedPrompt?.versions[0]) {
      return;
    }

    const response = await api.exportPrompt({
      title: selectedPrompt.title,
      promptVersionId: selectedPrompt.versions[0].id,
      prompt: selectedPrompt.versions[0].compiledPrompt,
      format
    });

    alert(`Export created: ${String((response.artifact as { filename: string }).filename)}`);
  };

  return (
    <div>
      <PageHeader title="Saved Prompts" subtitle="Review versions, run scoring, and export artifacts." />

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-2 rounded-2xl border border-slate-200 p-3">
          {prompts.map((prompt) => (
            <button
              key={prompt.id}
              onClick={() => setSelectedPrompt(prompt)}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm ${
                selectedPrompt?.id === prompt.id ? "bg-cyan-500 text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              <p className="font-medium">{prompt.title}</p>
              <p className="text-xs opacity-80">{prompt.category}</p>
            </button>
          ))}
        </aside>

        <section className="space-y-4 rounded-2xl border border-slate-200 p-4">
          {selectedPrompt?.versions[0] ? (
            <>
              <h3 className="text-lg font-semibold text-slate-900">{selectedPrompt.title}</h3>
              <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap rounded-xl bg-slate-950 p-4 text-xs text-slate-200">
                {selectedPrompt.versions[0].compiledPrompt}
              </pre>
              <div className="flex flex-wrap gap-2">
                <button className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white" onClick={onScore}>
                  Score Prompt
                </button>
                <button className="rounded-lg border border-slate-300 px-3 py-2 text-xs" onClick={() => onExport("markdown")}>Export MD</button>
                <button className="rounded-lg border border-slate-300 px-3 py-2 text-xs" onClick={() => onExport("json")}>Export JSON</button>
                <button className="rounded-lg border border-slate-300 px-3 py-2 text-xs" onClick={() => onExport("yaml")}>Export YAML</button>
                <button className="rounded-lg border border-slate-300 px-3 py-2 text-xs" onClick={() => onExport("python")}>Export PY</button>
                <button className="rounded-lg border border-slate-300 px-3 py-2 text-xs" onClick={() => onExport("typescript")}>Export TS</button>
              </div>
              {score ? (
                <div className="rounded-xl bg-slate-100 p-3 text-sm text-slate-700">
                  <p>Overall: <strong>{score.overall}</strong></p>
                  <p>Clarity: {score.clarity} | Determinism: {score.determinism} | Structure: {score.structure}</p>
                  <p>Hallucination Risk: {score.hallucinationRisk} | Instruction Hierarchy: {score.instructionHierarchy}</p>
                </div>
              ) : null}
            </>
          ) : (
            <p className="text-sm text-slate-500">Create prompts from Prompt Builder to populate this view.</p>
          )}
        </section>
      </div>
    </div>
  );
}
