"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

const links = [
  { href: "/", label: "Latihan" },
  { href: "/history", label: "Riwayat" },
  { href: "/categories", label: "Wordlist" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-paper-light/85 dark:bg-paper-dark/85 border-b border-paper-border dark:border-paper-darkborder">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight flex items-center gap-2 text-clay-600 dark:text-clay-400"
        >
          <Logo className="w-7 h-7" />
          <span className="text-ink dark:text-ink-dark">speechmaxxing</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                pathname === link.href
                  ? "bg-clay-50 dark:bg-clay-700/20 text-clay-700 dark:text-clay-300"
                  : "text-ink-soft dark:text-ink-darksoft hover:text-ink dark:hover:text-ink-dark"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user && (
            <button
              onClick={handleSignOut}
              className="hidden sm:inline-flex text-sm font-medium text-ink-soft dark:text-ink-darksoft hover:text-clay-600 dark:hover:text-clay-300 px-3 py-1.5 transition-colors duration-200"
            >
              Keluar
            </button>
          )}
        </div>
      </div>

      <nav className="sm:hidden flex items-center gap-1 px-5 pb-3 -mt-1 overflow-x-auto">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
              pathname === link.href
                ? "bg-clay-50 dark:bg-clay-700/20 text-clay-700 dark:text-clay-300"
                : "text-ink-soft dark:text-ink-darksoft"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
