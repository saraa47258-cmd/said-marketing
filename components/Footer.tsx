"use client";

interface FooterProps {
  text: string;
  links: { label: string; href: string }[];
}

export default function Footer({ text, links }: FooterProps) {
  return (
    <footer className="footer-section">
      <div className="footer-top">
        <div className="container">
          <div className="row g-4">
            {/* Brand Column */}
            <div className="col-lg-4 col-md-6">
              <div className="footer-brand">Said Marketing</div>
              <p className="footer-desc">
                نبني أنظمة تسويق واضحة للشركات في عُمان — من التخطيط إلى التنفيذ والقياس.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-lg-3 col-md-6">
              <div className="footer-links-title">روابط سريعة</div>
              {links.map((link) => (
                <a key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Box */}
            <div className="col-lg-5 col-md-12">
              <div className="footer-cta-box">
                <p>جاهز لبناء نظام تسويق واضح لنشاطك؟</p>
                <a href="#final-cta" className="footer-cta-btn">
                  احجز مكالمة تشخيص
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">{text}</div>
      </div>
    </footer>
  );
}
