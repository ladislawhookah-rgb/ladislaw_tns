"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import type { PortfolioCase } from "@/types/portfolio";
import { Button } from "@/components/ui/button";

export function CaseStudyModal({
  card,
  open,
  onClose,
}: {
  card: PortfolioCase | null;
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("portfolio");

  useBodyScrollLock(open && !!card);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && card && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] grid place-items-center bg-black/50 px-4 backdrop-blur-sm dark:bg-zinc-950/82"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[min(90vh,860px)] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-gradient-to-b from-slate-200/90 to-white p-[1px] dark:from-white/15 dark:to-white/[0.03]"
          >
            <div className="rounded-[27px] bg-white p-6 sm:p-8 dark:bg-zinc-900/92">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{card.tech}</div>
                  <h3 id="case-study-title" className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                    {card.title}
                  </h3>
                  <div className="mt-2 inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-500/25 dark:text-emerald-300 dark:ring-emerald-500/30">
                    {card.metric}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-slate-200/80 px-3 py-2 text-sm text-slate-800 ring-1 ring-slate-300 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white/80 dark:ring-white/15 dark:hover:bg-white/15"
                >
                  {t("modal_close")}
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 dark:text-white/75">
                <section>
                  <div className="text-xs font-semibold uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_context")}</div>
                  <p className="mt-2">{card.context}</p>
                </section>
                <section>
                  <div className="text-xs font-semibold uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_role")}</div>
                  <p className="mt-2">{card.role}</p>
                </section>
                <section>
                  <div className="text-xs font-semibold uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_challenge")}</div>
                  <p className="mt-2">{card.challenge}</p>
                </section>
                <section>
                  <div className="text-xs font-semibold uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_solution")}</div>
                  <p className="mt-2">{card.solution}</p>
                </section>
                <section>
                  <div className="text-xs font-semibold uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_results")}</div>
                  <ul className="mt-3 space-y-2">
                    {card.results.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-slate-800 dark:text-white/85">
                        <span className="mt-0.5 inline-grid h-5 w-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/25 dark:text-emerald-300 dark:ring-emerald-500/30">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="m20 6-11 11-5-5" />
                          </svg>
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="primary" href={card.liveLink} target="_blank" rel="noreferrer">
                  {t("modal_live")}
                </Button>
                <Button variant="secondary" type="button" onClick={onClose}>
                  {t("modal_close")}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
