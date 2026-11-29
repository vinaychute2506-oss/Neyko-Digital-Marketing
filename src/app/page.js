import React from "react";

export const metadata = {
  title: "NEYKO — A.I. Tech. Growth. Everything.",
  description:
    "One connected growth partner combining strategy, creative, media, technology and measurement to make brands impossible to ignore.",
  alternates: { canonical: "https://neyko.com" },
  openGraph: {
    title: "NEYKO — A.I. Tech. Growth. Everything.",
    description:
      "Strategy, creative, media, technology and measurement combined into one joined-up growth partner.",
    url: "https://neyko.com",
    type: "website",
  },
};
import BrandIntroLoader from "@/components/ui/BrandIntroLoader";
import Hero from "@/components/home/Hero";
import HumanPlusAi from "@/components/home/HumanPlusAi";
import ServicesSection from "@/components/home/ServicesSection";
import AiStack from "@/components/home/AiStack";
import HowWeWorkTimeline from "@/components/home/HowWeWorkTimeline";
import ProblemWorkflow from "@/components/home/ProblemWorkflow";
import BrandSocialContentSection from "@/components/home/BrandSocialContentSection";
import AiEngine from "@/components/home/AiEngine";
import PortfolioMasonry from "@/components/home/PortfolioMasonry";
import IntelligenceDashboard from "@/components/home/IntelligenceDashboard";
import ContactForm from "@/components/home/ContactForm";
import JsonLd from "@/components/seo/JsonLd";

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NEYKO",
  url: "https://neyko.com",
  description:
    "One connected growth partner combining strategy, creative, media, technology and measurement to make brands impossible to ignore.",
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-dark relative overflow-x-hidden">
      <JsonLd data={WEBSITE_SCHEMA} />
      {/* 00. Brand Intro Loader */}
      <BrandIntroLoader />

      {/* 01. Hero — A.I. Tech. Growth. Everything. */}
      <Hero />

      {/* 02. About / Point of View — One partner. Every touchpoint. */}
      <HumanPlusAi />

      {/* 03. Four Primary Capabilities */}
      <ServicesSection />

      {/* 04. Six Complementary Disciplines */}
      <AiStack />

      {/* 05. The NEYKO Method (Discover, Design, Build, Launch, Improve) */}
      <HowWeWorkTimeline />

      {/* 06. Growth & Performance */}
      <ProblemWorkflow />

      {/* 07. Brand, Social & Content */}
      <BrandSocialContentSection />

      {/* 08. Digital, Data & AI */}
      <AiEngine />

      {/* 09. Selected Work & Additional Categories */}
      <PortfolioMasonry />

      {/* 10. Measure What Matters */}
      <IntelligenceDashboard />

      {/* 11. Final Conversation CTA & Lead Capture */}
      <ContactForm />
    </div>
  );
}
