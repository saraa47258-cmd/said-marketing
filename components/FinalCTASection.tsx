"use client";

import Section from "./Section";
import CTAButton from "./CTAButton";

interface FinalCTASectionProps {
  title: string;
  ctaText: string;
  note: string;
}

export default function FinalCTASection({ title, ctaText, note }: FinalCTASectionProps) {
  return (
    <Section id="final-cta" className="final-cta-section section-padding-lg">
      <div className="container">
        <h2 className="final-cta-title fade-up">{title}</h2>
        <div className="fade-up" style={{ position: 'relative', zIndex: 1 }}>
          <CTAButton text={ctaText} href="#final-cta" />
        </div>
        <p className="final-cta-note fade-up">{note}</p>
      </div>
    </Section>
  );
}
