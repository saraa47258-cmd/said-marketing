"use client";

import Section from "./Section";

interface PainSectionProps {
  title: string;
  points: string[];
  conclusion: string;
}

export default function PainSection({ title, points, conclusion }: PainSectionProps) {
  return (
    <Section id="pain" className="pain-section section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <span className="section-tag fade-up">المشكلة</span>
            <h2 className="section-title fade-up">{title}</h2>
          </div>
          <div className="col-lg-7">
            <div className="pain-card fade-up">
              {points.map((point, i) => (
                <div className="pain-point" key={i}>
                  <span className="pain-icon">📈</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <div className="pain-conclusion fade-up">{conclusion}</div>
          </div>
        </div>
      </div>
    </Section>
  );
}
