"use client";

import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { CATEGORIES, WORDLISTS } from "@/lib/wordlists";

function CategoriesContent() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const words = WORDLISTS[active] || [];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
              active === cat.id
                ? "bg-clay-600 border-clay-600 text-white"
                : "border-paper-border dark:border-paper-darkborder text-ink-soft dark:text-ink-darksoft"
            }`}
          >
            {cat.label}
            <span className="ml-1.5 opacity-70">
              {WORDLISTS[cat.id]?.length}
            </span>
          </button>
        ))}
      </div>

      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          {words.map((w) => (
            <span
              key={w}
              className="px-3 py-1.5 rounded-lg bg-paper-light dark:bg-paper-dark border border-paper-border dark:border-paper-darkborder text-sm"
            >
              {w}
            </span>
          ))}
        </div>
      </div>

      <p className="text-xs text-ink-soft dark:text-ink-darksoft mt-4">
        Mau menambah atau mengubah daftar kata? Edit langsung file{" "}
        <code className="font-mono bg-paper-light dark:bg-paper-dark px-1.5 py-0.5 rounded">
          lib/wordlists.js
        </code>{" "}
        di kode sumber, lalu deploy ulang.
      </p>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <AuthGuard>
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
          Wordlist
        </h1>
        <p className="text-ink-soft dark:text-ink-darksoft mt-1">
          Semua kata per kategori yang bisa muncul di sesi latihanmu.
        </p>
      </div>
      <CategoriesContent />
    </AuthGuard>
  );
}
