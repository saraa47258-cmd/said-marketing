"use client";

import Section from "./Section";

interface PricingSectionProps {
  title: string;
  text: string;
}

export default function PricingSection({ title, text }: PricingSectionProps) {
  return (
    <Section id="pricing" className="pricing-section section-padding">
      <div className="container">
        <div className="text-center">
          <span className="section-tag fade-up">باقة الشراكة</span>
          <h2 className="section-title fade-up">{title}</h2>
        </div>
        <div className="mt-4 fade-up">
          <div className="pricing-box">
            <p className="price-label">يبدأ من</p>
            <p className="price">800 <span>ر.ع / شهريًا</span></p>
            <p className="mb-0 price-note">{text}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
