"use client";

import Section from "./Section";

interface TestimonialItem {
  id: string;
  videoUrl: string;
  text: string;
}

interface TestimonialsSectionProps {
  title: string;
  items: TestimonialItem[];
}

export default function TestimonialsSection({ title, items }: TestimonialsSectionProps) {
  return (
    <Section id="testimonials" className="testimonials-section section-padding">
      <div className="container">
        <div className="text-center">
          <span className="section-tag fade-up">آراء عملائنا</span>
          <h2 className="section-title fade-up">{title}</h2>
        </div>
        <div className="row g-3 g-md-4 mt-3 mt-md-4 justify-content-center">
          {items.map((item) => (
            <div className="col-lg-6" key={item.id}>
              <div className="testimonial-card fade-up">
                <div className="video-placeholder">
                  {item.videoUrl ? (
                    <iframe
                      src={item.videoUrl}
                      allowFullScreen
                      title="testimonial video"
                    />
                  ) : (
                    <span>▶</span>
                  )}
                </div>
                <p className="testimonial-text">&ldquo;{item.text}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
