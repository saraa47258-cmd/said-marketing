"use client";

import Section from "./Section";
import CTAButton from "./CTAButton";

interface HeroSectionProps {
  title: string;
  description: string;
  ctaText: string;
}

const trustBadges = [
  { icon: "📊", label: "نظام 90 يوم" },
  { icon: "📈", label: "تقارير شهرية" },
  { icon: "🤝", label: "شريك نمو" },
  { icon: "🎯", label: "نتائج قابلة للقياس" },
];

export default function HeroSection({ title, description, ctaText }: HeroSectionProps) {
  return (
    <Section id="hero" className="hero-section">
      {/* Floating Blobs */}
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="hero-blob hero-blob-3" />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-lg-9 text-center">
            <h1 className="hero-title fade-up">{title}</h1>
            <p className="hero-desc mx-auto fade-up">{description}</p>
            <div className="hero-buttons fade-up">
              <CTAButton text={ctaText} />
              <a href="#how-we-work" className="btn-secondary-cta">
                شاهد كيف نعمل
                <span style={{ fontSize: "1.1rem" }}>←</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="trust-badges fade-up">
              {trustBadges.map((badge, i) => (
                <div className="trust-chip" key={i}>
                  <span className="chip-icon">{badge.icon}</span>
                  {badge.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
