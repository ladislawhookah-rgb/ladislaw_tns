"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { PortfolioCase } from "@/types/portfolio";
import { CaseStudyModal } from "@/components/sections/CaseStudyModal";
import { PortfolioCard } from "@/components/sections/PortfolioCard";

export function Portfolio() {
  const t = useTranslations("portfolio");
  const cards = t.raw("cards") as PortfolioCase[];
  const [active, setActive] = useState<PortfolioCase | null>(null);
  const [open, setOpen] = useState(false);

  const handleOpen = (card: PortfolioCase) => {
    setActive(card);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <section id="portfolio" className="border-t border-slate-300/90 bg-slate-50 py-20 dark:border-white/15 dark:bg-zinc-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{t("title")}</h2>
            <p className="mt-3 text-slate-700 dark:text-zinc-300">{t("subtitle")}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
            {cards.map((card, i) => (
              <PortfolioCard key={`${card.title}-${i}`} card={card} index={i} onOpenDetails={handleOpen} />
            ))}
          </div>
        </div>
      </section>
      <CaseStudyModal card={active} open={open} onClose={handleClose} />
    </>
  );
}
