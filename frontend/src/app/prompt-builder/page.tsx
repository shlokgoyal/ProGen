"use client";

import { useState } from "react";

import { PageHeader } from "@/components/page-header";
import { api } from "@/lib/api";

export default function PromptBuilderPage() {
  const [role, setRole] = useState("a senior AI solutions architect");
  const [task, setTask] = useState("Generate a production-grade agent system prompt for extracting structured business insights.");
  const [constraints, setConstraints] = useState("Never fabricate facts\nUse deterministic wording\nRespect instruction hierarchy");
  const [outputFormat, setOutputFormat] = useState("Return JSON with fields: summary, assumptions, extracted_entities, confidence");
  const [examples, setExamples] = useState("Input: transcript text ... -> Output: JSON summary");
  const [edgeCases, setEdgeCases] = useState("Missing transcript data\nAmbiguous values\nConflicting source statements");
  const [title, setTitle] = useState("Insight Extractor Agent");
  const [category, setCategory] = useState("DATA_EXTRACTION");
  const [compiledPrompt, setCompiledPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const onCompile = async () => {
    setLoading(true);
    try {
      const response = await api.compilePrompt({
        role,
        task,
        constraints: constraints.split("\n").filter(Boolean),
        outputFormat,
        examples: examples.split("\n").filter(Boolean),
        edgeCases: edgeCases.split("\n").filter(Boolean)
      });
      setCompiledPrompt(String(response.compiledPrompt ?? ""));
    } finally {
      setLoading(false);
    }
  };

  const onSave = async () => {
    setLoading(true);
    try {
      const saved = await api.createPrompt({
        title,
        category,
        role,
        task,
        constraints: constraints.split("\n").filter(Boolean),
        outputFormat,
        examples: examples.split("\n").filter(Boolean),
        edgeCases: edgeCases.split("\n").filter(Boolean)
      });
      alert(`Prompt saved: ${saved.title}`);
      setCompiledPrompt(saved.versions[0]?.compiledPrompt ?? "");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader title="Prompt Builder" subtitle="Generate structured prompts using the 7-section framework." />

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Prompt title" />
          <select className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="AI_AGENT">AI Agent</option>
            <option value="CHATBOT">Chatbot</option>
            <option value="SUMMARIZATION">Summarization</option>
            <option value="TRANSCRIPTION">Transcription</option>
            <option value="CODING_ASSISTANT">Coding Assistant</option>
            <option value="MARKETING_CONTENT">Marketing Content</option>
            <option value="DATA_EXTRACTION">Data Extraction</option>
          </select>
          <textarea className="h-20 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={role} onChange={(event) => setRole(event.target.value)} placeholder="Role" />
          <textarea className="h-24 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={task} onChange={(event) => setTask(event.target.value)} placeholder="Task instructions" />
          <textarea className="h-24 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={constraints} onChange={(event) => setConstraints(event.target.value)} placeholder="One constraint per line" />
          <textarea className="h-20 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={outputFormat} onChange={(event) => setOutputFormat(event.target.value)} placeholder="Output format" />
          <textarea className="h-16 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={examples} onChange={(event) => setExamples(event.target.value)} placeholder="Examples" />
          <textarea className="h-16 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" value={edgeCases} onChange={(event) => setEdgeCases(event.target.value)} placeholder="Edge cases" />

          <div className="flex gap-2">
            <button className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60" onClick={onCompile} disabled={loading}>
              Compile
            </button>
            <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60" onClick={onSave} disabled={loading}>
              Save Prompt
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 p-4">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Compiled Prompt</h3>
          <pre className="max-h-[640px] overflow-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-4 text-xs text-slate-200">{compiledPrompt || "Compile a prompt to preview the generated system instructions."}</pre>
        </section>
      </div>
    </div>
  );
}
