"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Header() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const nav = [
    { id: "about", label: t("about") },
    { id: "portfolio", label: t("portfolio") },
    { id: "services", label: t("services") },
    { id: "contact", label: t("contact") },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-zinc-950/75",
        scrolled
          ? "border-slate-300/90 bg-white/92 dark:border-white/15 dark:bg-zinc-950/88"
          : "border-transparent bg-white/75 dark:bg-zinc-950/55"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Home">
          <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-[0_8px_30px_-10px_rgba(99,102,241,.6)]">
            <span className="text-sm font-black tracking-tight text-white">V</span>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_theme(colors.emerald.400)]" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wider text-slate-900 dark:text-white">VLADYSLAV</div>
            <div className="text-[10px] uppercase tracking-[.2em] text-slate-600 dark:text-zinc-400">engineer • 4+ yrs</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-900/5 hover:text-slate-900 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex">
            <LanguageSwitcher />
          </div>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-slate-700 ring-1 ring-slate-200 transition hover:bg-white dark:bg-white/5 dark:text-white/80 dark:ring-white/10 dark:hover:bg-white/10 md:hidden"
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-slate-200/90 bg-white/95 backdrop-blur dark:border-white/15 dark:bg-zinc-950/95 md:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
              <div className="grid grid-cols-2 gap-2">
                {nav.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setTimeout(() => scrollToId(item.id), 50);
                    }}
                    className="rounded-xl bg-slate-900/[0.04] px-4 py-3 text-left text-sm font-medium text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-900/[0.07] dark:bg-white/5 dark:text-white/90 dark:ring-white/10 dark:hover:bg-white/10"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="mt-3">
                <LanguageSwitcher className="w-full flex-wrap justify-center" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
