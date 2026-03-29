"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const locales = routing.locales;

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className={cn("flex items-center gap-1 rounded-xl bg-white/80 p-1 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10", className)}>
      {locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          className={cn(
            "rounded-lg px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition",
            locale === l
              ? "bg-slate-900 text-white dark:bg-white dark:text-black"
              : "text-slate-600 hover:text-slate-900 dark:text-zinc-300 dark:hover:text-white"
          )}
          aria-label={`Switch language to ${l}`}
          prefetch
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
