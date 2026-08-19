"use client";

import AuthGuard from "@/components/AuthGuard";
import SessionFlow from "@/components/SessionFlow";

export default function HomePage() {
  return (
    <AuthGuard>
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
          Sesi Latihan
        </h1>
        <p className="text-ink-soft dark:text-ink-darksoft mt-1">
          Pilih kata, riset, tulis, bicara, lalu evaluasi — satu putaran per
          latihan.
        </p>
      </div>
      <SessionFlow />
    </AuthGuard>
  );
}
