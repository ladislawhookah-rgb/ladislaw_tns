"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const { resolvedTheme } = useTheme();
  const packages = useMemo(() => t.raw("packages") as string[], [t]);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "", package: packages[2] ?? "Pro" });

  useEffect(() => {
    if (!packages.includes(form.package)) {
      setForm((prev) => ({ ...prev, package: packages[2] ?? packages[0] }));
    }
  }, [form.package, packages]);

  useEffect(() => {
    const prefill = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const packageName = customEvent.detail;
      if (packages.includes(packageName)) {
        setForm((prev) => ({ ...prev, package: packageName }));
      }
    };
    window.addEventListener("prefill-package", prefill as EventListener);
    return () => window.removeEventListener("prefill-package", prefill as EventListener);
  }, [packages]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          package: form.package,
          locale,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Request failed");
      }

      setSent(true);
      setForm({ name: "", email: "", message: "", package: packages[2] ?? packages[0] });
      setTimeout(() => setSent(false), 3500);
    } catch {
      setError(t("error"));
    } finally {
      setLoading(false);
    }
  };

  const links = [
    { key: "telegram", label: t("social.telegram"), value: "@vladyslav_dev", href: "https://t.me/vladyslav_dev" },
    { key: "instagram", label: t("social.instagram"), value: "@vladyslav.dev", href: "https://instagram.com/vladyslav.dev" },
    { key: "facebook", label: t("social.facebook"), value: "facebook.com/vladyslav.dev", href: "https://facebook.com/vladyslav.dev" },
    { key: "phone", label: t("social.phone"), value: "+380 (99) 123-45-67", href: "tel:+380991234567" },
    { key: "email", label: t("social.email"), value: "hello@vladyslav.dev", href: "mailto:hello@vladyslav.dev" },
  ];

  const isDark = resolvedTheme === "dark";

  return (
    <section id="contact" className="border-t border-slate-300/90 bg-slate-100/90 py-20 dark:border-white/15 dark:bg-zinc-950/90 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{t("title")}</h2>
            <p className="mt-3 max-w-prose text-slate-600 dark:text-white/70">{t("subtitle")}</p>
            <div className="mt-8 space-y-3 text-sm text-slate-600 dark:text-white/60">
              {links.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 rounded-xl bg-white/90 px-3 py-2 ring-1 ring-slate-200/90 transition hover:bg-white dark:bg-white/5 dark:ring-white/10 dark:hover:bg-white/10"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-200/70 ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
                    <span className="text-xs font-semibold uppercase text-slate-700 dark:text-zinc-400">{link.label.slice(0, 2)}</span>
                  </span>
                  <span className="text-slate-800 transition group-hover:text-slate-900 dark:text-white/85 dark:group-hover:text-white">
                    {link.label}: {link.value}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="rounded-[28px] bg-gradient-to-b from-slate-200/90 to-white p-[1px] dark:from-white/10 dark:to-white/[0.03]"
            >
              <div className="rounded-[27px] bg-white/95 p-6 backdrop-blur sm:p-8 dark:bg-zinc-900/75">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-white/80">{t("name")}</span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:bg-white/10"
                      placeholder="Vladyslav"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-white/80">{t("email")}</span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:bg-white/10"
                      placeholder="you@company.com"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-white/80">{t("package")}</span>
                    <select
                      value={form.package}
                      onChange={(e) => setForm((f) => ({ ...f, package: e.target.value }))}
                      className="w-full appearance-none rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-white/20 dark:focus:bg-white/10"
                    >
                      {packages.map((p) => (
                        <option key={p} value={p} className={isDark ? "bg-slate-950 text-white" : "bg-white text-slate-900"}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-white/80">{t("message")}</span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:bg-white/10"
                      placeholder="Коротко про задачу, бюджет і терміни..."
                    />
                  </label>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Button variant="primary" type="submit">
                    <span className="flex items-center gap-2">
                      {loading ? (
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" opacity=".2" />
                          <path d="M22 12a10 10 0 0 1-10 10" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="m22 2-7 20-4-9-9-4 20-7z" />
                        </svg>
                      )}
                      {loading ? t("sending") : t("send")}
                    </span>
                  </Button>
                  <AnimatePresence>
                    {sent && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="text-sm font-medium text-emerald-700 dark:text-emerald-300"
                      >
                        {t("success")}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="text-sm font-medium text-rose-600 dark:text-rose-300"
                      >
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-slate-500 dark:text-white/40">{t("privacy")}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
