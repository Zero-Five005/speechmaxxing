"use client";

import { useEffect, useMemo, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabaseClient";
import { CATEGORIES } from "@/lib/wordlists";

function HistoryContent() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data, error } = await supabase
        .from("sessions")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (!error) setSessions(data || []);
      setLoading(false);
    })();
  }, [user]);

  const stats = useMemo(() => {
    const total = sessions.length;
    const byCategory = {};
    sessions.forEach((s) => {
      byCategory[s.category] = (byCategory[s.category] || 0) + 1;
    });
    const topCategory = Object.entries(byCategory).sort(
      (a, b) => b[1] - a[1]
    )[0];

    // streak: hitung hari berturut-turut dengan minimal 1 sesi
    const days = new Set(
      sessions.map((s) => new Date(s.created_at).toDateString())
    );
    let streak = 0;
    let cursor = new Date();
    while (days.has(cursor.toDateString())) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return { total, topCategory, streak };
  }, [sessions]);

  if (loading) {
    return (
      <p className="text-sm text-ink-soft dark:text-ink-darksoft">
        Memuat riwayat…
      </p>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="card p-4 text-center">
          <p className="font-display text-2xl font-semibold text-clay-600 dark:text-clay-300">
            {stats.total}
          </p>
          <p className="text-xs text-ink-soft dark:text-ink-darksoft mt-1">
            Total sesi
          </p>
        </div>
        <div className="card p-4 text-center">
          <p className="font-display text-2xl font-semibold text-clay-600 dark:text-clay-300">
            {stats.streak}
          </p>
          <p className="text-xs text-ink-soft dark:text-ink-darksoft mt-1">
            Hari beruntun
          </p>
        </div>
        <div className="card p-4 text-center">
          <p className="font-display text-sm font-semibold text-clay-600 dark:text-clay-300 mt-1.5 truncate">
            {stats.topCategory
              ? CATEGORIES.find((c) => c.id === stats.topCategory[0])?.label
              : "—"}
          </p>
          <p className="text-xs text-ink-soft dark:text-ink-darksoft mt-1">
            Kategori favorit
          </p>
        </div>
      </div>

      {sessions.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-ink-soft dark:text-ink-darksoft text-sm">
            Belum ada sesi tersimpan. Mulai latihan pertamamu di halaman
            Latihan.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => {
            const isOpen = openId === s.id;
            return (
              <div key={s.id} className="card overflow-hidden">
                <button
                  onClick={() => setOpenId(isOpen ? null : s.id)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">{s.word}</p>
                    <p className="text-xs text-ink-soft dark:text-ink-darksoft mt-0.5">
                      {CATEGORIES.find((c) => c.id === s.category)?.label} ·{" "}
                      {new Date(s.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`shrink-0 transition-transform duration-200 text-ink-soft dark:text-ink-darksoft ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 space-y-4 border-t border-paper-border dark:border-paper-darkborder pt-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-darksoft mb-1">
                        Kesimpulan
                      </p>
                      <p className="text-sm whitespace-pre-wrap">
                        {s.notes || "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-darksoft mb-1">
                        Transkrip
                      </p>
                      <p className="text-sm whitespace-pre-wrap">
                        {s.transcript || "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-darksoft mb-1">
                        Feedback AI
                      </p>
                      <p className="text-sm whitespace-pre-wrap">
                        {s.ai_feedback || "—"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function HistoryPage() {
  return (
    <AuthGuard>
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
          Riwayat Latihan
        </h1>
        <p className="text-ink-soft dark:text-ink-darksoft mt-1">
          Lihat progres dan sesi-sesi latihan sebelumnya.
        </p>
      </div>
      <HistoryContent />
    </AuthGuard>
  );
}
