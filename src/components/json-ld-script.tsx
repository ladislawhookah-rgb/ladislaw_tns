import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site";

type FaqItem = { question: string; answer: string };

export async function JsonLdScript({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "schema" });
  const base = getSiteUrl();
  const pageUrl = `${base}/${locale}`;
  const placeId = `${base}/#place-cherkasy-oblast`;
  const faqItems = (t.raw("faq") as FaqItem[] | undefined) ?? [];
  const sameAs = ((t.raw("same_as") as string[] | undefined) ?? []).filter(Boolean);

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": `${base}/#person`,
    name: t("person_name"),
    jobTitle: t("job"),
    description: t("description"),
    url: pageUrl,
    nationality: { "@type": "Country", name: "Ukraine" },
    homeLocation: { "@id": placeId },
    workLocation: { "@id": placeId },
    knowsAbout: t.raw("knows_about") as string[],
  };
  if (sameAs.length > 0) {
    person.sameAs = sameAs;
  }

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      url: base,
      name: t("site_name"),
      description: t("description"),
      inLanguage: routing.locales,
      publisher: { "@id": `${base}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: t("site_name"),
      description: t("description"),
      inLanguage: locale,
      isPartOf: { "@id": `${base}/#website` },
      about: { "@id": `${base}/#person` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t("breadcrumb_home"),
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Place",
      "@id": placeId,
      name: t("place_name"),
      address: {
        "@type": "PostalAddress",
        addressRegion: t("address_region"),
        addressCountry: "UA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 49.4444,
        longitude: 32.0598,
      },
    },
    person,
    {
      "@type": "ProfessionalService",
      "@id": `${base}/#service`,
      name: t("service_name"),
      description: t("service_description"),
      url: pageUrl,
      provider: { "@id": `${base}/#person` },
      areaServed: [{ "@id": placeId }, { "@type": "Country", name: "Ukraine" }, "European Union"],
      serviceType: t.raw("service_types") as string[],
      availableLanguage: routing.locales,
    },
  ];

  if (faqItems.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  const data = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
