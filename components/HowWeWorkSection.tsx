"use client";

import Section from "./Section";

interface HowWeWorkSectionProps {
  title: string;
  subtitle: string;
  steps: { title: string; items: string[] }[];
  footer: string;
}

export default function HowWeWorkSection({
  title,
  subtitle,
  steps,
  footer,
}: HowWeWorkSectionProps) {
  return (
    <Section id="how-we-work" className="how-we-work-section section-padding-lg">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag fade-up">منهجيتنا</span>
          <h2 className="section-title fade-up">{title}</h2>
          <p className="section-subtitle centered fade-up">{subtitle}</p>
        </div>
        <div className="row g-3 g-md-4">
          {steps.map((step, i) => (
            <div className="col-12 col-md-6 col-lg-4" key={i}>
              <div className="step-card fade-up">
                <div className="step-number">{i + 1}</div>
                <h4>{step.title}</h4>
                <ul className="list-unstyled">
                  {step.items.map((item, j) => (
                    <li key={j} className="d-flex align-items-start gap-2 mb-2">
                      <span className="step-dot mt-2">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center fade-up">
          <div className="how-footer-text">{footer}</div>
        </div>
      </div>
    </Section>
  );
}
