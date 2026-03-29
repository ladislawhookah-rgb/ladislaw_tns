import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { JsonLdScript } from "@/components/json-ld-script";
import { routing } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function openGraphLocaleTag(locale: string): string {
  if (locale === "uk") return "uk_UA";
  if (locale === "en") return "en_US";
  if (locale === "ru") return "ru_UA";
  return "pl_PL";
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");
  const base = getSiteUrl();
  const canonical = `${base}/${locale}`;
  const keywords = t("keywords")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  const ogLocale = openGraphLocaleTag(locale);
  const alternateOg = routing.locales.filter((l) => l !== locale).map(openGraphLocaleTag);

  return {
    title,
    description,
    keywords,
    authors: [{ name: t("author_name"), url: canonical }],
    creator: t("author_name"),
    alternates: {
      canonical,
      languages: {
        "uk-UA": `${base}/uk`,
        en: `${base}/en`,
        "ru-UA": `${base}/ru`,
        "pl-PL": `${base}/pl`,
        "x-default": `${base}/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: ogLocale,
      alternateLocale: alternateOg,
      url: canonical,
      siteName: t("site_name"),
      countryName: "Ukraine",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "theme-color": "#050507",
      "geo.region": "UA-71",
      "geo.placename": "Cherkasy Oblast",
      "ICBM": "49.4444, 32.0598",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <>
      <JsonLdScript locale={locale} />
      <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
    </>
  );
}
