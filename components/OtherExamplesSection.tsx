"use client";

import Section from "./Section";

interface ExampleItem {
  id: string;
  label: string;
  imageUrl: string;
}

interface OtherExamplesSectionProps {
  title: string;
  items: ExampleItem[];
}

export default function OtherExamplesSection({ title, items }: OtherExamplesSectionProps) {
  return (
    <Section id="examples" className="section-padding">
      <div className="container">
        <div className="text-center">
          <span className="section-tag fade-up">أعمالنا</span>
          <h2 className="section-title fade-up">{title}</h2>
        </div>
        <div className="row g-3 g-md-4 mt-3 mt-md-4">
          {items.map((item) => (
            <div className="col-12 col-sm-6 col-md-4" key={item.id}>
              <div className="gallery-placeholder fade-up">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.label} />
                ) : (
                  <span>{item.label}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
