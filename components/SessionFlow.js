"use client";

import { useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabaseClient";
import { CATEGORIES } from "@/lib/wordlists";
import WordPicker from "@/components/WordPicker";
import Timer from "@/components/Timer";
import StepIndicator from "@/components/StepIndicator";
import RichTextArea from "@/components/RichTextArea";

const RESEARCH_OPTIONS = [10, 12, 15];

export default function SessionFlow() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [word, setWord] = useState(null);
  const [researchMinutes, setResearchMinutes] = useState(12);
  const [notes, setNotes] = useState("");
  const [transcript, setTranscript] = useState("");
  const [aiFeedback, setAiFeedback] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copyState, setCopyState] = useState("idle");

  const categoryLabel = useMemo(
    () => CATEGORIES.find((c) => c.id === word?.category)?.label,
    [word]
  );

  const exportPrompt = useMemo(() => {
    if (!word) return "";
    return `Aku sedang berlatih impromptu speech. Topik/kata: "${word.word}" (kategori: ${categoryLabel}).

Berikut poin-poin kesimpulan yang aku tulis setelah riset:
"""
${notes || "(belum diisi)"}
"""

Berikut transkrip penjelasanku secara lisan (durasi ~1 menit):
"""
${transcript || "(belum diisi)"}
"""

Tolong nilai secara objektif dan konstruktif:
1. Seberapa akurat penjelasan lisanku dibanding poin-poin riset yang kutulis?
2. Seberapa komprehensif — adakah poin penting yang terlewat atau meleset?
3. Struktur & kejelasan penyampaian (alur, transisi, kesimpulan).
4. Beri skor 1-10 dan 2-3 saran konkret untuk sesi berikutnya.`;
  }, [word, categoryLabel, notes, transcript]);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(exportPrompt);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2000);
    } catch (e) {
      setCopyState("error");
    }
  };

  const resetAll = () => {
    setStep(1);
    setWord(null);
    setNotes("");
    setTranscript("");
    setAiFeedback("");
    setSaved(false);
    setCopyState("idle");
  };

  const saveSession = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("sessions").insert({
      user_id: user.id,
      category: word.category,
      word: word.word,
      research_minutes: researchMinutes,
      notes,
      transcript,
      ai_feedback: aiFeedback,
      completed_at: new Date().toISOString(),
    });
    setSaving(false);
    if (!error) setSaved(true);
  };

  return (
    <div>
      <StepIndicator current={step} />

      {step === 1 && (
        <WordPicker
          onPick={(picked) => {
            setWord(picked);
            setStep(2);
          }}
        />
      )}

      {step === 2 && word && (
        <div className="card p-6 sm:p-8 animate-fadeUp">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-display text-xl font-semibold">
              Langkah 2 — Riset
            </h2>
            <span className="text-xs px-2.5 py-1 rounded-full bg-clay-50 dark:bg-clay-700/20 text-clay-700 dark:text-clay-300 font-medium">
              {word.word}
            </span>
          </div>
          <p className="text-sm text-ink-soft dark:text-ink-darksoft mb-5">
            Cari informasi tentang topik ini di internet. Catat poin-poin
            penting di kertas seperti biasa.
          </p>

          <div className="flex justify-center gap-2 mb-4">
            {RESEARCH_OPTIONS.map((min) => (
              <button
                key={min}
                onClick={() => setResearchMinutes(min)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
                  researchMinutes === min
                    ? "bg-ink dark:bg-ink-dark text-paper-light dark:text-paper-dark border-transparent"
                    : "border-paper-border dark:border-paper-darkborder text-ink-soft dark:text-ink-darksoft"
                }`}
              >
                {min} menit
              </button>
            ))}
          </div>

          <Timer
            durationMinutes={researchMinutes}
            label="Waktu riset"
            onComplete={() => {}}
          />

          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(1)} className="btn-secondary">
              ← Ganti kata
            </button>
            <button onClick={() => setStep(3)} className="btn-primary">
              Lanjut tulis kesimpulan →
            </button>
          </div>
        </div>
      )}

      {step === 3 && word && (
        <div className="card p-6 sm:p-8 animate-fadeUp">
          <h2 className="font-display text-xl font-semibold mb-1">
            Langkah 3 — Catat Kesimpulan
          </h2>
          <p className="text-sm text-ink-soft dark:text-ink-darksoft mb-5">
            Pindahkan poin-poin yang kamu tulis di kertas ke sini, sebagai
            acuan penilaian nanti.
          </p>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: definisi, 3 poin utama, contoh kasus, kesimpulan…"
            className="textarea-field min-h-[220px]"
          />
          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(2)} className="btn-secondary">
              ← Kembali
            </button>
            <button
              onClick={() => setStep(4)}
              disabled={!notes.trim()}
              className="btn-primary"
            >
              Lanjut ke sesi bicara →
            </button>
          </div>
        </div>
      )}

      {step === 4 && word && (
        <div className="card p-6 sm:p-8 animate-fadeUp">
          <h2 className="font-display text-xl font-semibold mb-1">
            Langkah 4 — Bicara di Depan Kamera
          </h2>
          <p className="text-sm text-ink-soft dark:text-ink-darksoft mb-5">
            Nyalakan kamera/perekam kamu, lalu jelaskan topik ini selama 1
            menit tanpa membaca catatan.
          </p>
          <Timer durationMinutes={1} label="Waktu bicara" />
          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(3)} className="btn-secondary">
              ← Kembali
            </button>
            <button onClick={() => setStep(5)} className="btn-primary">
              Lanjut masukkan transkrip →
            </button>
          </div>
        </div>
      )}

      {step === 5 && word && (
        <div className="card p-6 sm:p-8 animate-fadeUp">
          <h2 className="font-display text-xl font-semibold mb-1">
            Langkah 5 — Transkrip
          </h2>
          <p className="text-sm text-ink-soft dark:text-ink-darksoft mb-5">
            Tulis ulang (atau tempel) apa yang kamu ucapkan di rekaman video
            tadi.
          </p>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Tempel teks hasil kamu berbicara di depan kamera…"
            className="textarea-field min-h-[220px]"
          />
          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(4)} className="btn-secondary">
              ← Kembali
            </button>
            <button
              onClick={() => setStep(6)}
              disabled={!transcript.trim()}
              className="btn-primary"
            >
              Lanjut ke penilaian AI →
            </button>
          </div>
        </div>
      )}

      {step === 6 && word && (
        <div className="card p-6 sm:p-8 animate-fadeUp">
          <h2 className="font-display text-xl font-semibold mb-1">
            Langkah 6 — Penilaian AI
          </h2>
          <p className="text-sm text-ink-soft dark:text-ink-darksoft mb-5">
            Salin prompt di bawah ini, tempel ke AI chat gratis pilihanmu
            (mis. Deepseek), lalu tempel balik hasil penilaiannya di sini.
          </p>

          <div className="rounded-lg bg-paper-light dark:bg-paper-dark border border-paper-border dark:border-paper-darkborder p-4 mb-3 max-h-52 overflow-y-auto">
            <pre className="whitespace-pre-wrap text-xs font-mono text-ink-soft dark:text-ink-darksoft">
              {exportPrompt}
            </pre>
          </div>
          <button onClick={copyPrompt} className="btn-secondary mb-6">
            {copyState === "copied"
              ? "Tersalin ✓"
              : copyState === "error"
              ? "Gagal menyalin, salin manual"
              : "Salin prompt"}
          </button>

          <label className="block text-sm font-medium mb-1.5">
            Tempel hasil feedback AI di sini
          </label>
          <RichTextArea
            value={aiFeedback}
            onChange={setAiFeedback}
            placeholder="Tempel hasil penilaian dari AI chat… (bintang-bintang otomatis jadi tebal)"
            minHeightClass="min-h-[160px]"
          />

          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(5)} className="btn-secondary">
              ← Kembali
            </button>
            <button
              onClick={() => {
                saveSession();
                setStep(7);
              }}
              className="btn-primary"
            >
              Simpan sesi →
            </button>
          </div>
        </div>
      )}

      {step === 7 && word && (
        <div className="card p-6 sm:p-8 text-center animate-fadeUp">
          <div className="w-12 h-12 rounded-full bg-sage-100 dark:bg-sage-600/15 flex items-center justify-center mx-auto mb-4">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-sage-600 dark:text-sage-300"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h2 className="font-display text-xl font-semibold mb-1">
            {saving
              ? "Menyimpan…"
              : saved
              ? "Sesi tersimpan!"
              : "Sesi selesai"}
          </h2>
          <p className="text-sm text-ink-soft dark:text-ink-darksoft mb-6">
            Kata &ldquo;{word.word}&rdquo; sudah dicatat di riwayat kamu.
            Konsistensi harian adalah kuncinya — sampai jumpa di sesi
            berikutnya.
          </p>
          <button onClick={resetAll} className="btn-primary">
            Mulai sesi baru
          </button>
        </div>
      )}
    </div>
  );
}
