import Link from "next/link";

import { PageHeader } from "@/components/page-header";

export default function Home() {
  const modules = [
    {
      title: "Prompt Builder",
      href: "/prompt-builder",
      description:
        "Generate structured prompts with role, constraints, output format, and examples."
    },
    {
      title: "Prompt Optimizer",
      href: "/prompt-optimizer",
      description:
        "Refine existing prompts using deterministic instruction hierarchy and schema-first rules."
    },
    {
      title: "Prompt Playground",
      href: "/prompt-playground",
      description:
        "Run prompts against multiple models and compare response quality side by side."
    },
    {
      title: "Prompt Templates",
      href: "/prompt-templates",
      description:
        "Seed and manage reusable templates for agents, chatbots, coding, and extraction."
    },
    {
      title: "Saved Prompts",
      href: "/saved-prompts",
      description:
        "Browse prompt versions, scoring history, and optimize iteratively."
    },
    {
      title: "Export Engine",
      href: "/saved-prompts",
      description:
        "Export prompts to Markdown, JSON, YAML, Python, and TypeScript artifacts."
    }
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="PromptForge control plane for generation, optimization, testing, scoring, and exports."
      />

      <section className="rounded-3xl bg-linear-to-r from-cyan-500 to-blue-600 p-8 text-white shadow-lg">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-100">System Prompt Engineering Suite</p>
        <h1 className="mt-3 font-[var(--font-space-grotesk)] text-4xl font-bold tracking-tight">PromptForge</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-cyan-50">
          Build prompt assets like software: versioned, scored, tested across models, and exportable for production.
        </p>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <Link
            href={module.href}
            key={module.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5"
          >
            <h3 className="text-lg font-semibold text-slate-900">{module.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{module.description}</p>
          </Link>
        ))}
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-900 p-5 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Quality Target</p>
          <p className="mt-2 text-3xl font-bold">80+</p>
          <p className="mt-1 text-sm text-slate-300">Overall prompt score threshold for release.</p>
        </div>
        <div className="rounded-2xl bg-cyan-500 p-5 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-100">Determinism</p>
          <p className="mt-2 text-3xl font-bold">High</p>
          <p className="mt-1 text-sm text-cyan-100">Schema-first outputs with strict instruction hierarchy.</p>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Export Formats</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">5</p>
          <p className="mt-1 text-sm text-slate-600">Markdown, JSON, YAML, Python, TypeScript.</p>
        </div>
      </section>
    </div>
  );
}
