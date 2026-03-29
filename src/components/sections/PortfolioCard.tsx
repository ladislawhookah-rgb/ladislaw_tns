"use client";

import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { scrollToId } from "@/lib/scroll";
import type { PortfolioCase } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function PortfolioCard({
  card,
  index,
  onOpenDetails,
}: {
  card: PortfolioCase;
  index: number;
  onOpenDetails: (card: PortfolioCase) => void;
}) {
  const t = useTranslations("portfolio");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  const colSpan =
    index % 6 === 0
      ? "lg:col-span-7"
      : index % 6 === 1
        ? "lg:col-span-5"
        : index % 6 === 2
          ? "lg:col-span-5"
          : index % 6 === 3
            ? "lg:col-span-7"
            : "lg:col-span-6";
  const height = index % 6 < 2 ? "h-[320px]" : "h-[260px]";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: (index % 3) * 0.05 }}
      className={cn(
        "group relative overflow-hidden rounded-[28px] bg-gradient-to-b from-slate-200/90 to-white p-[1px] dark:from-white/10 dark:to-white/[0.03]",
        colSpan
      )}
    >
      <div className={cn("relative flex h-full w-full flex-col overflow-hidden rounded-[27px] bg-white/90 dark:bg-zinc-900/72", height)}>
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90 transition duration-700 group-hover:scale-105 dark:opacity-80"
            style={{
              backgroundImage: `url(https://picsum.photos/seed/${encodeURIComponent(card.imageSeed)}/1200/800)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent dark:from-black dark:via-black/60 dark:to-transparent" />
        </div>

        <div className="relative mt-auto p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 ring-1 ring-slate-200/90 backdrop-blur dark:bg-white/10 dark:text-white/80 dark:ring-white/15">
              {card.tech}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-500/25 dark:text-emerald-300 dark:ring-emerald-500/30">
              {card.metric}
            </span>
          </div>
          <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">{card.title}</h3>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={() => scrollToId("contact")}>
              {t("cta_discuss")}
            </Button>
            <Button variant="ghost" type="button" onClick={() => onOpenDetails(card)}>
              {t("cta_details")}
            </Button>
          </div>
        </div>

        <div className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 bg-[radial-gradient(600px_200px_at_20%_-20%,rgba(15,23,42,.12),transparent)] dark:bg-[radial-gradient(600px_200px_at_20%_-20%,rgba(255,255,255,.15),transparent)]" />
        </div>
      </div>
    </motion.div>
  );
}
