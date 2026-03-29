"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { scrollToId } from "@/lib/scroll";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ladislawPhoto  from  "./img/Vladyslav.webp";

function SkillsMarquee({ items }: { items: string[] }) {
  const duplicated = useMemo(() => [...items, ...items], [items]);
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-300/80 bg-white dark:border-white/15 dark:bg-zinc-900/50">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-100 to-transparent dark:from-zinc-950" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-100 to-transparent dark:from-zinc-950" />
      <motion.div
        className="flex gap-2 py-3"
        initial={{ x: 0 }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 28 }}
      >
        {duplicated.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="whitespace-nowrap rounded-full bg-slate-200/90 px-3 py-1.5 text-xs font-medium text-slate-900 ring-1 ring-slate-300/80 sm:text-sm dark:bg-white/10 dark:text-zinc-100 dark:ring-white/15"
          >
            {skill}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function About() {
  const t = useTranslations("about");
  const tNav = useTranslations("nav");
  const skills = t.raw("skills") as string[];
  const pillars = t.raw("pillars") as string[];

  return (
    <section
      id="about"
      className="relative border-t border-slate-300/90 bg-slate-100/90 py-16 dark:border-white/15 dark:bg-zinc-950/85 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photo + tagline */}
          <div className="flex flex-col items-center lg:col-span-4 lg:items-start">
            <div
              className={cn(
                "relative aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-3xl shadow-xl ring-2 ring-slate-300/90",
                "dark:ring-white/20 dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,.65)]",
                "bg-slate-200 dark:bg-zinc-800"
              )}
            >
              <Image
                src={ladislawPhoto}
                alt={t("photo_alt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 280px, 320px"
                priority
              />
            </div>
            <p className="mt-4 max-w-[280px] text-center text-sm font-medium text-slate-700 dark:text-zinc-300 lg:text-left">
              {t("tagline")}
            </p>
          </div>

          {/* Copy + skills */}
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{t("title")}</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-700 dark:text-zinc-300">{t("bio")}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="secondary" href="#contact">
                {tNav("contact")}
              </Button>
              <Button variant="ghost" onClick={() => scrollToId("portfolio")}>
                {tNav("portfolio")}
              </Button>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-300/80 bg-white p-5 shadow-sm dark:border-white/12 dark:bg-zinc-900/60 dark:shadow-none sm:p-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:text-zinc-400">{t("skills_title")}</div>
              <SkillsMarquee items={skills} />
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {pillars.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg bg-slate-100 px-3 py-2.5 text-center text-xs font-medium text-slate-900 ring-1 ring-slate-200/90 sm:text-sm dark:bg-white/5 dark:text-zinc-100 dark:ring-white/12"
                  >
                    {item}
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
