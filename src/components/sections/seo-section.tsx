"use client";

import { useTranslations } from "next-intl";

export function SeoSection() {
  const t = useTranslations("seo");
  const points = t.raw("points") as { k: string; v: string }[];

  return (
    <section className="border-t border-slate-300/90 bg-slate-50 py-16 dark:border-white/15 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-gradient-to-b from-slate-200/90 to-white p-[1px] dark:from-white/10 dark:to-white/[0.03]">
          <div className="rounded-[27px] bg-white/95 p-6 sm:p-8 dark:bg-zinc-900/70">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <h3 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">{t("title")}</h3>
              <div className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:grid-cols-4">
                {points.map((p) => (
                  <div
                    key={p.k}
                    className="rounded-2xl bg-slate-100/90 p-4 text-center ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10"
                  >
                    <div className="text-2xl font-black text-slate-900 dark:text-white">{p.v}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-widest text-slate-500 dark:text-white/50">{p.k}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
