"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  return (
    <footer className="border-t border-slate-300/90 bg-slate-50 py-10 dark:border-white/15 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600">
            <span className="text-sm font-black text-white">V</span>
          </div>
          <div className="text-sm text-slate-700 dark:text-zinc-300">
            © {new Date().getFullYear()} Vladyslav • {t("rights")}
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-700 dark:text-zinc-400">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white">
            {t("home")}
          </Link>
          <a href="#portfolio" className="hover:text-slate-900 dark:hover:text-white">
            {tNav("portfolio")}
          </a>
          <a href="#services" className="hover:text-slate-900 dark:hover:text-white">
            {tNav("services")}
          </a>
          <a href="#contact" className="hover:text-slate-900 dark:hover:text-white">
            {tNav("contact")}
          </a>
        </div>
      </div>
    </footer>
  );
}
