"use client";

import { useEffect, useState } from "react";
import { fetchContent, getContent } from "@/lib/contentStore";
import { ContentData } from "@/content/defaultContent";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SectionDivider from "@/components/SectionDivider";
import PainSection from "@/components/PainSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import CaseStudySection from "@/components/CaseStudySection";
import OtherExamplesSection from "@/components/OtherExamplesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhoIsItForSection from "@/components/WhoIsItForSection";
import PricingSection from "@/components/PricingSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  const [content, setContent] = useState<ContentData | null>(null);

  useEffect(() => {
    // جلب المحتوى من API (MySQL) مع fallback إلى localStorage
    fetchContent()
      .then(setContent)
      .catch(() => setContent(getContent()));
  }, []);

  if (!content) return null;

  return (
    <>
      <Navbar brand={content.navbar.brand} links={content.navbar.links} />
      <main>
        <HeroSection
          title={content.hero.title}
          description={content.hero.description}
          ctaText={content.hero.ctaText}
        />

        {/* Hero → Pain (white) */}
        <SectionDivider color="#ffffff" bgColor="#1E2A44" variant="wave" />

        <PainSection
          title={content.pain.title}
          points={content.pain.points}
          conclusion={content.pain.conclusion}
        />

        {/* Pain (white) → How We Work (alt bg) */}
        <SectionDivider color="#F2F2F8" bgColor="#ffffff" variant="curve" />

        <HowWeWorkSection
          title={content.howWeWork.title}
          subtitle={content.howWeWork.subtitle}
          steps={content.howWeWork.steps}
          footer={content.howWeWork.footer}
        />

        {/* How We Work (alt) → Case Study (white) */}
        <SectionDivider color="#ffffff" bgColor="#F2F2F8" variant="wave" />

        <CaseStudySection
          title={content.caseStudy.title}
          description={content.caseStudy.description}
          challenge={content.caseStudy.challenge}
          actions={content.caseStudy.actions}
          result={content.caseStudy.result}
        />

        {/* Case Study (white) → Examples (main bg) */}
        <SectionDivider color="#FAFAFC" bgColor="#ffffff" variant="curve" />

        <OtherExamplesSection
          title={content.otherExamples.title}
          items={content.otherExamples.items}
        />

        {/* Examples → Testimonials (alt bg) */}
        <SectionDivider color="#F2F2F8" bgColor="#FAFAFC" variant="wave" />

        <TestimonialsSection
          title={content.testimonials.title}
          items={content.testimonials.items}
        />

        {/* Testimonials (alt) → Who (white) */}
        <SectionDivider color="#ffffff" bgColor="#F2F2F8" variant="curve" />

        <WhoIsItForSection
          title={content.whoIsItFor.title}
          checks={content.whoIsItFor.checks}
        />

        {/* Who (white) → Pricing (alt) */}
        <SectionDivider color="#F2F2F8" bgColor="#ffffff" variant="wave" />

        <PricingSection
          title={content.pricing.title}
          text={content.pricing.text}
        />

        {/* Pricing (alt) → Final CTA (dark) */}
        <SectionDivider color="#1E2A44" bgColor="#F2F2F8" variant="tilt" />

        <FinalCTASection
          title={content.finalCta.title}
          ctaText={content.finalCta.ctaText}
          note={content.finalCta.note}
        />
      </main>
      <Footer text={content.footer.text} links={content.footer.links} />
    </>
  );
}
