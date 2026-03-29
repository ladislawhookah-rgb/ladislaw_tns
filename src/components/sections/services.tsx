"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import type { Plan } from "@/types/plan";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { scrollToId } from "@/lib/scroll";

function PricingCard({ plan, onSelect }: { plan: Plan; onSelect: (plan: Plan) => void }) {
  const t = useTranslations("services");
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn(
        "relative rounded-[28px] p-[1px]",
        plan.highlight
          ? "bg-gradient-to-b from-violet-600/50 to-indigo-600/35 dark:from-violet-600/60 dark:to-indigo-600/40"
          : "bg-gradient-to-b from-slate-200/90 to-white dark:from-white/10 dark:to-white/[0.03]"
      )}
    >
      <div
        className={cn(
          "relative h-full rounded-[27px] p-6 backdrop-blur sm:p-8",
          plan.highlight ? "bg-white/90 dark:bg-zinc-900/65" : "bg-white/95 dark:bg-zinc-900/72"
        )}
      >
        {plan.highlight && (
          <div className="absolute -top-3 right-6 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white shadow-lg dark:bg-white dark:text-black">
            {t("popular")}
          </div>
        )}
        <div className="text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-white/50">{plan.name}</div>
        <div className="mt-2 text-4xl font-black tracking-tight text-slate-900 dark:text-white">{plan.price}</div>
        <ul className="mt-6 space-y-3">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-slate-700 dark:text-white/80">
              <span className="mt-0.5 inline-grid h-5 w-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/25 dark:text-emerald-300 dark:ring-emerald-500/30">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="m20 6-11 11-5-5" />
                </svg>
              </span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button variant={plan.highlight ? "primary" : "secondary"} type="button" onClick={() => onSelect(plan)}>
            {t("cta")}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

function PlanModal({ plan, onClose }: { plan: Plan | null; onClose: () => void }) {
  const t = useTranslations("services");

  useEffect(() => {
    if (!plan) return;
    const closeByEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeByEsc);
    return () => window.removeEventListener("keydown", closeByEsc);
  }, [onClose, plan]);

  const orderPlan = () => {
    if (!plan) return;
    window.dispatchEvent(new CustomEvent("prefill-package", { detail: plan.name }));
    onClose();
    setTimeout(() => scrollToId("contact"), 120);
  };

  return (
    <AnimatePresence>
      {plan && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-black/45 px-4 backdrop-blur-sm dark:bg-zinc-950/80"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[28px] bg-gradient-to-b from-slate-200/90 to-white p-[1px] dark:from-white/15 dark:to-white/[0.03]"
          >
            <div className="rounded-[27px] bg-white p-6 sm:p-8 dark:bg-zinc-900/85">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_title")}</div>
                  <h3 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">{plan.name}</h3>
                  <div className="mt-2 text-xl font-bold text-emerald-700 dark:text-emerald-300">{plan.price}</div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-slate-200/80 px-3 py-2 text-sm text-slate-800 ring-1 ring-slate-300 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white/80 dark:ring-white/15 dark:hover:bg-white/15"
                >
                  {t("modal_close")}
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">{plan.details}</p>

              <div className="mt-5 rounded-2xl bg-slate-100/90 p-4 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
                <div className="text-xs uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_timeline")}</div>
                <div className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{plan.timeline}</div>
              </div>

              <div className="mt-6 text-xs uppercase tracking-[.2em] text-slate-500 dark:text-white/50">{t("modal_about")}</div>
              <ul className="mt-3 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-700 dark:text-white/80">
                    <span className="mt-0.5 inline-grid h-5 w-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/25 dark:text-emerald-300 dark:ring-emerald-500/30">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="m20 6-11 11-5-5" />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button variant="primary" type="button" onClick={orderPlan}>
                  {t("modal_order")}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Services() {
  const t = useTranslations("services");
  const plans = t.raw("plans") as Plan[];
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <>
      <section id="services" className="border-t border-slate-300/90 bg-slate-100/90 py-20 dark:border-white/15 dark:bg-zinc-950/90 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{t("title")}</h2>
            <p className="mt-3 text-slate-700 dark:text-zinc-300">{t("subtitle")}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p) => (
              <PricingCard key={p.name} plan={p} onSelect={setSelectedPlan} />
            ))}
          </div>
        </div>
      </section>
      <PlanModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </>
  );
}
