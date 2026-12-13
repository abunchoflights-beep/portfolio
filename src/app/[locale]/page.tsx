import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioView from "@/components/PortfolioView";
import { DICTIONARIES } from "@/data/dictionary";
import { isLocale } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = isLocale(locale) ? locale : "en";
  return {
    title: DICTIONARIES[validLocale].meta.title,
    description: DICTIONARIES[validLocale].meta.description,
  };
}

export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return <PortfolioView locale={locale} />;
}
