"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { appConfig } from "@/lib/config";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/prompt-builder", label: "Prompt Builder" },
  { href: "/prompt-optimizer", label: "Prompt Optimizer" },
  { href: "/prompt-playground", label: "Prompt Playground" },
  { href: "/prompt-templates", label: "Prompt Templates" },
  { href: "/saved-prompts", label: "Saved Prompts" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <aside className="hidden w-72 rounded-3xl bg-slate-900 p-5 text-slate-100 shadow-xl lg:block">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Prompt Platform</p>
          <h1 className="mt-2 text-2xl font-semibold">{appConfig.name}</h1>
          <nav className="mt-8 space-y-2">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-xl px-3 py-2 text-sm transition ${
                    active ? "bg-cyan-500 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="w-full rounded-3xl bg-white p-5 shadow-sm lg:p-8">{children}</main>
      </div>
    </div>
  );
}
