"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Button({
  children,
  variant = "primary",
  onClick,
  href,
  type = "button",
  target,
  rel,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
}) {
  const base =
    "group relative inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 " +
    "focus-visible:ring-slate-400 focus-visible:ring-offset-slate-100 dark:focus-visible:ring-white/70 dark:focus-visible:ring-offset-black";
  const styles = {
    primary:
      "bg-slate-900 text-white shadow hover:-translate-y-px hover:shadow-lg dark:bg-white dark:text-black dark:hover:shadow-[0_10px_30px_-10px_rgba(255,255,255,.5)]",
    secondary:
      "bg-slate-200/90 text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-200 " +
      "dark:bg-white/10 dark:text-white dark:ring-white/15 dark:hover:bg-white/15 dark:hover:ring-white/25",
    ghost: "text-slate-700 hover:text-slate-900 dark:text-white/80 dark:hover:text-white",
  } as const;
  const content = (
    <span className="relative flex items-center gap-2">
      {children}
      <motion.span
        aria-hidden
        className="h-px w-6 origin-left bg-current"
        initial={{ scaleX: 0, opacity: 0.6 }}
        whileHover={{ scaleX: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
    </span>
  );
  if (href) {
    return (
      <a href={href} className={cn(base, styles[variant])} onClick={onClick} target={target} rel={rel}>
        {content}
        <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-slate-900/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100 dark:from-white/10" />
      </a>
    );
  }
  return (
    <button type={type} className={cn(base, styles[variant])} onClick={onClick}>
      {content}
      <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-slate-900/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100 dark:from-white/10" />
    </button>
  );
}
