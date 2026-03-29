"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { scrollToId } from "@/lib/scroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  const t = useTranslations("hero");
  const title = t.raw("title") as [string, string, string];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const ySubtitle = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const springY = useSpring(yBg, { stiffness: 100, damping: 30, mass: 0.2 });

  return (
    <section id="home" ref={ref} className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_20%,rgba(99,102,241,.18),transparent),radial-gradient(60%_50%_at_20%_70%,rgba(16,185,129,.12),transparent)] dark:bg-[radial-gradient(80%_60%_at_70%_20%,rgba(99,102,241,.25),transparent),radial-gradient(60%_50%_at_20%_70%,rgba(16,185,129,.18),transparent)]" />
        <motion.div
          style={{ y: springY }}
          className="absolute -top-32 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-gradient-to-b from-violet-600/15 to-transparent blur-3xl dark:from-violet-600/20"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(248,250,252,.85)_60%,rgba(241,245,249,.98))] dark:bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,.6)_60%,rgba(0,0,0,.95))]" />
        <div className="absolute inset-0 opacity-[.06] [background-image:linear-gradient(rgb(15_23_42)_1px,transparent_1px),linear-gradient(90deg,rgb(15_23_42)_1px,transparent_1px)] [background-size:40px_40px] dark:[background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <Badge>{t("badge")}</Badge>
          <motion.h1
            style={{ y: yTitle }}
            className="mt-6 text-[38px] font-black leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[56px] dark:text-white"
          >
            {title[0]}{" "}
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent dark:from-violet-300 dark:via-indigo-300 dark:to-emerald-300">
              {title[1]}
            </span>{" "}
            <br className="hidden sm:block" />
            {title[2]}
          </motion.h1>
          <motion.p
            style={{ y: ySubtitle }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-zinc-300"
          >
            {t("subtitle")}
          </motion.p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={() => scrollToId("portfolio")}>
              {t("cta_primary")}
            </Button>
            <Button variant="secondary" onClick={() => scrollToId("contact")}>
              {t("cta_secondary")}
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { label: t("stat_projects"), value: "24+" },
              { label: t("stat_conversion"), value: "+38%" },
              { label: t("stat_a11y"), value: "98/100" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/80 p-4 ring-1 ring-slate-200/90 dark:bg-white/5 dark:ring-inset dark:ring-white/10"
              >
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{s.value}</div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-slate-500 dark:text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative"
        >
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[28px] bg-gradient-to-b from-slate-200/80 to-white p-[1px] shadow-xl dark:from-white/10 dark:to-white/5 dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)]">
            <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(60%_40%_at_30%_20%,rgba(15,23,42,.08),transparent)] dark:bg-[radial-gradient(60%_40%_at_30%_20%,rgba(255,255,255,.2),transparent)]" />
            <div className="relative h-full w-full rounded-[27px] bg-white/90 backdrop-blur-xl dark:bg-zinc-900/70">
              <div className="flex items-center gap-2 border-b border-slate-200/90 px-4 py-3 dark:border-white/10">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
                <div className="ml-auto h-7 w-48 rounded-lg bg-slate-200/80 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10" />
              </div>
              <div className="grid h-[calc(100%-52px)] grid-cols-12 gap-0">
                <div className="col-span-4 border-r border-slate-200/90 p-4 dark:border-white/10">
                  <div className="space-y-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-9 rounded-xl bg-slate-200/70 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10"
                        style={{ opacity: 1 - i * 0.12 }}
                      />
                    ))}
                  </div>
                </div>
                <div className="col-span-8 p-4">
                  <div className="mb-4 h-10 w-2/3 rounded-xl bg-slate-200/90 dark:bg-white/10" />
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-12 rounded-2xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 p-[1px] dark:from-violet-600/30 dark:to-indigo-600/30">
                      <div className="rounded-2xl bg-white/70 p-4 dark:bg-zinc-800/60">
                        <div className="mb-3 h-4 w-40 rounded bg-slate-200/90 dark:bg-white/10" />
                        <div className="grid grid-cols-3 gap-3">
                          {Array.from({ length: 3 }).map((_, i) => (
                            <div
                              key={i}
                              className="h-24 rounded-xl bg-slate-200/70 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="col-span-5 h-40 rounded-2xl bg-slate-200/70 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10" />
                    <div className="col-span-7 h-40 rounded-2xl bg-slate-200/70 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white/90 p-4 shadow-2xl ring-1 ring-slate-200/90 backdrop-blur dark:bg-white/10 dark:ring-white/15 md:block"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/25 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-500/30">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m20 6-11 11-5-5" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{t("floating_cwv_title")}</div>
                <div className="text-xs text-slate-500 dark:text-white/60">{t("floating_cwv_sub")}</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="absolute -right-4 top-10 hidden rounded-2xl bg-white/90 p-4 shadow-2xl ring-1 ring-slate-200/90 backdrop-blur dark:bg-white/10 dark:ring-white/15 md:block"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/15 text-violet-700 ring-1 ring-violet-500/25 dark:bg-violet-500/20 dark:text-violet-200 dark:ring-violet-500/30">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{t("floating_conv_title")}</div>
                <div className="text-xs text-slate-500 dark:text-white/60">{t("floating_conv_sub")}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
