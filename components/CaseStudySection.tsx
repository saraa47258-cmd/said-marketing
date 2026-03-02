"use client";

import Section from "./Section";

interface CaseStudySectionProps {
  title: string;
  description: string;
  challenge: string;
  actions: string[];
  result: string;
}

export default function CaseStudySection({
  title,
  description,
  challenge,
  actions,
  result,
}: CaseStudySectionProps) {
  return (
    <Section id="case-study" className="case-study-section section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="text-center">
              <span className="section-tag fade-up">دراسة حالة</span>
              <h2 className="section-title fade-up">{title}</h2>
              <p className="section-subtitle centered fade-up">{description}</p>
            </div>

            <div className="row g-4 mt-2">
              {/* Challenge */}
              <div className="col-md-12 fade-up">
                <div className="case-card">
                  <span className="case-badge challenge">⚡ التحدي</span>
                  <p style={{ fontSize: "1.05rem", margin: 0, lineHeight: 1.9 }}>{challenge}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="col-md-12 fade-up">
                <div className="case-card">
                  <span className="case-badge actions">🛠 ما قمنا به</span>
                  <div className="mt-2">
                    {actions.map((action, i) => (
                      <div key={i} className="case-action-item">
                        <span className="case-action-check">✓</span>
                        <span style={{ lineHeight: 1.8 }}>{action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Result */}
              <div className="col-md-12 fade-up">
                <div className="result-box">{result}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
