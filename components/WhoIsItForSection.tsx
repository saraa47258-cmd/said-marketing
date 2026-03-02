"use client";

import Section from "./Section";

interface WhoIsItForSectionProps {
  title: string;
  checks: string[];
}

export default function WhoIsItForSection({ title, checks }: WhoIsItForSectionProps) {
  return (
    <Section id="who-is-it-for" className="who-section section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7 text-center">
            <span className="section-tag fade-up">الفئة المستهدفة</span>
            <h2 className="section-title fade-up">{title}</h2>
            <div className="mt-4 text-start">
              {checks.map((check, i) => (
                <div className="check-item fade-up" key={i}>
                  <span className="check-icon">✔</span>
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
