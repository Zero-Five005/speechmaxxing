"use client";

import { useState } from "react";
import { CATEGORIES, getRandomWordFromMultiple } from "@/lib/wordlists";

export default function WordPicker({ onPick }) {
  const [selected, setSelected] = useState(CATEGORIES.map((c) => c.id));
  const [result, setResult] = useState(null);
  const [spinning, setSpinning] = useState(false);

  const toggleCategory = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const allSelected = selected.length === CATEGORIES.length;
  const toggleAll = () => {
    setSelected(allSelected ? [] : CATEGORIES.map((c) => c.id));
  };

  const pick = () => {
    if (selected.length === 0) return;
    setSpinning(true);
    setTimeout(() => {
      const picked = getRandomWordFromMultiple(selected);
      setResult(picked);
      setSpinning(false);
    }, 420);
  };

  const confirm = () => {
    if (result) onPick(result);
  };

  return (
    <div className="card p-6 sm:p-8 animate-fadeUp">
      <h2 className="font-display text-xl font-semibold mb-1">
        Langkah 1 — Pilih Kata
      </h2>
      <p className="text-sm text-ink-soft dark:text-ink-darksoft mb-5">
        Filter berdasarkan topik, lalu tarik satu kata secara acak dari
        kategori yang kamu pilih.
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={toggleAll}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
            allSelected
              ? "bg-ink dark:bg-ink-dark text-paper-light dark:text-paper-dark border-transparent"
              : "border-paper-border dark:border-paper-darkborder text-ink-soft dark:text-ink-darksoft"
          }`}
        >
          Semua kategori
        </button>
        {CATEGORIES.map((cat) => {
          const active = selected.includes(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggleCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
                active
                  ? "bg-clay-50 dark:bg-clay-700/20 border-clay-300 dark:border-clay-600 text-clay-700 dark:text-clay-300"
                  : "border-paper-border dark:border-paper-darkborder text-ink-soft dark:text-ink-darksoft hover:text-ink dark:hover:text-ink-dark"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl2 border border-dashed border-paper-border dark:border-paper-darkborder bg-paper-light/60 dark:bg-paper-dark/60 py-10 px-6 flex flex-col items-center justify-center text-center min-h-[140px]">
        {result ? (
          <div className="animate-fadeUp">
            <p className="text-xs uppercase tracking-wide text-ink-soft dark:text-ink-darksoft mb-2">
              {CATEGORIES.find((c) => c.id === result.category)?.label}
            </p>
            <p className="font-display text-3xl sm:text-4xl font-semibold text-clay-600 dark:text-clay-300">
              {result.word}
            </p>
          </div>
        ) : (
          <p className="text-ink-soft dark:text-ink-darksoft text-sm">
            Klik &ldquo;Tarik kata&rdquo; untuk mulai
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button
          onClick={pick}
          disabled={selected.length === 0 || spinning}
          className="btn-secondary"
        >
          {spinning ? "Mengacak…" : result ? "Tarik ulang" : "Tarik kata"}
        </button>
        <button
          onClick={confirm}
          disabled={!result}
          className="btn-primary"
        >
          Pakai kata ini, mulai riset →
        </button>
      </div>
    </div>
  );
}
