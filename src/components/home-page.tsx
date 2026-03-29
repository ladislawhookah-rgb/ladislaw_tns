"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { SeoSection } from "@/components/sections/seo-section";
import { Services } from "@/components/sections/services";

export function HomePage() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div
      className={cn(
        "min-h-screen antialiased selection:bg-violet-200/80 selection:text-slate-900 dark:selection:bg-violet-500/35 dark:selection:text-white"
      )}
    >
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div
          className={cn(
            "absolute inset-0",
            resolvedTheme === "light" ? "bg-[#f1f5f9]" : "bg-[#0f1117]",
            !resolvedTheme && "bg-[#0f1117]"
          )}
        />
        <div className="absolute -top-1/2 left-1/2 h-[1200px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,.18),transparent)] blur-3xl dark:bg-[radial-gradient(closest-side,rgba(124,58,237,.26),transparent)]" />
        <div className="absolute top-1/3 -left-1/3 h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,.14),transparent)] blur-3xl dark:bg-[radial-gradient(closest-side,rgba(16,185,129,.18),transparent)]" />
      </div>

      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <SeoSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
