import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/landing-page";

export function generateStaticParams() {
  return [{ locale: "vi" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "en"
        ? "FindKids Chore — Little chores. Lifelong habits."
        : "FindKids Chore — Việc nhà nhỏ. Thói quen lớn.",
    description:
      locale === "en"
        ? "Help your family grow good habits with chores, parent-reviewed progress, stars, rewards, and achievement badges."
        : "Đồng hành cùng bé xây dựng thói quen tự lập qua nhiệm vụ việc nhà, sao, phần thưởng và huy hiệu trong FindKids Chore.",
    icons: { icon: "/brand/app-icon.webp", apple: "/brand/app-icon.webp" },
  };
}

export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "vi" && locale !== "en") notFound();
  return <LandingPage language={locale} />;
}
