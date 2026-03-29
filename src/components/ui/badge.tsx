import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur",
        "border-slate-300/80 bg-white/70 text-slate-700",
        "dark:border-white/10 dark:bg-white/5 dark:text-white/80"
      )}
    >
      <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_theme(colors.emerald.500)] dark:bg-emerald-400 dark:shadow-[0_0_12px_theme(colors.emerald.400)]" />
      {children}
    </span>
  );
}
