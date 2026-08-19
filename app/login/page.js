"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const { user, loading, signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace("/");
  }, [loading, user, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const { error } = await signIn(email, password);
    setSubmitting(false);
    if (error) {
      setError(
        error.message === "Invalid login credentials"
          ? "Email atau password salah."
          : error.message
      );
      return;
    }
    router.replace("/");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex justify-end p-5">
        <ThemeToggle />
      </div>
      <div className="flex-1 flex items-center justify-center px-5 pb-24">
        <div className="w-full max-w-sm animate-fadeUp">
          <div className="text-center mb-8">
            <Logo className="w-11 h-11 text-clay-500 mx-auto mb-5" />
            <h1 className="font-display text-2xl font-semibold">
              speechmaxxing
            </h1>
            <p className="text-ink-soft dark:text-ink-darksoft text-sm mt-1.5">
              Speak slightly better than before
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
              />
            </div>

            {error && (
              <p className="text-sm text-clay-600 dark:text-clay-300 bg-clay-50 dark:bg-clay-700/10 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full"
            >
              {submitting ? "Masuk…" : "Masuk"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
