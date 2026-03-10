"use client";

import { useEffect, useState } from "react";

import { PageHeader } from "@/components/page-header";
import { api } from "@/lib/api";
import { PromptTemplate } from "@/lib/types";

export default function PromptTemplatesPage() {
  const [templates, setTemplates] = useState<PromptTemplate[]>([]);
  const [loading, setLoading] = useState(false);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      const data = await api.getTemplates();
      setTemplates(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTemplates();
  }, []);

  const onSeed = async () => {
    setLoading(true);
    try {
      const data = await api.seedTemplates();
      setTemplates(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader title="Prompt Templates" subtitle="Seed and browse category-specific templates." />

      <div className="mb-4 flex gap-2">
        <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white" onClick={onSeed} disabled={loading}>
          Seed Default Templates
        </button>
        <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium" onClick={loadTemplates} disabled={loading}>
          Refresh
        </button>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {templates.map((template) => (
          <article key={template.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-cyan-600">{template.category}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{template.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{template.description}</p>
            <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-xs text-slate-700">{template.content}</pre>
          </article>
        ))}
      </section>
    </div>
  );
}
