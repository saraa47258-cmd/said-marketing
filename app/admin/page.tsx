"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { fetchContent, saveContentToAPI, resetContentFromAPI, getContent } from "@/lib/contentStore";
import defaultContent, { ContentData } from "@/content/defaultContent";

type AdminSection =
  | "hero"
  | "pain"
  | "howWeWork"
  | "caseStudy"
  | "otherExamples"
  | "testimonials"
  | "whoIsItFor"
  | "pricing"
  | "finalCta";

const sectionLabels: Record<AdminSection, string> = {
  hero: "Hero (البداية)",
  pain: "المشكلة",
  howWeWork: "كيف نعمل",
  caseStudy: "دراسة حالة",
  otherExamples: "نماذج مختارة",
  testimonials: "شهادات العملاء",
  whoIsItFor: "لمن يناسب",
  pricing: "الاستثمار",
  finalCta: "CTA النهائي",
};

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [content, setContent] = useState<ContentData>(defaultContent);
  const [activeSection, setActiveSection] = useState<AdminSection>("hero");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const session = sessionStorage.getItem("admin_logged_in");
    if (session === "true") {
      setIsLoggedIn(true);
      // جلب المحتوى من API (MySQL) مع fallback إلى localStorage
      fetchContent().then(setContent).catch(() => setContent(getContent()));
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const envUser = process.env.NEXT_PUBLIC_ADMIN_USER || "admin";
    const envPass = process.env.NEXT_PUBLIC_ADMIN_PASS || "Said@2026";
    if (username === envUser && password === envPass) {
      setIsLoggedIn(true);
      sessionStorage.setItem("admin_logged_in", "true");
      fetchContent().then(setContent).catch(() => setContent(getContent()));
      setLoginError("");
    } else {
      setLoginError("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_logged_in");
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  const handleSave = async () => {
    await saveContentToAPI(content);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = async () => {
    if (confirm("هل أنت متأكد من إعادة التعيين إلى المحتوى الافتراضي؟")) {
      await resetContentFromAPI();
      setContent(defaultContent);
    }
  };

  const updateField = (path: string, value: string) => {
    setContent((prev) => {
      const copy = JSON.parse(JSON.stringify(prev)) as ContentData;
      const keys = path.split(".");
      let obj: Record<string, unknown> = copy as unknown as Record<string, unknown>;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]] as Record<string, unknown>;
      }
      obj[keys[keys.length - 1]] = value;
      return copy;
    });
  };

  const updateArrayItem = (path: string, index: number, value: string) => {
    setContent((prev) => {
      const copy = JSON.parse(JSON.stringify(prev)) as ContentData;
      const keys = path.split(".");
      let obj: Record<string, unknown> = copy as unknown as Record<string, unknown>;
      for (let i = 0; i < keys.length; i++) {
        obj = obj[keys[i]] as Record<string, unknown>;
      }
      (obj as unknown as string[])[index] = value;
      return copy;
    });
  };

  /* ---------- LOGIN ---------- */
  if (!isLoggedIn) {
    return (
      <div className="login-wrapper">
        <div className="login-box">
          <h3
            style={{
              fontWeight: 800,
              color: "var(--primary)",
              marginBottom: "1.5rem",
              textAlign: "center",
            }}
          >
            تسجيل الدخول
          </h3>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-semibold">اسم المستخدم</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">كلمة المرور</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {loginError && (
              <div className="alert alert-danger py-2" style={{ fontSize: "0.9rem" }}>
                {loginError}
              </div>
            )}
            <button type="submit" className="btn btn-admin-save w-100 mt-2">
              دخول
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ---------- ADMIN PANEL ---------- */
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div className="admin-sidebar d-none d-md-block" style={{ width: 240 }}>
        <h5 className="text-white fw-bold mb-4 px-2">لوحة التحكم</h5>
        {(Object.keys(sectionLabels) as AdminSection[]).map((key) => (
          <a
            key={key}
            href="#"
            className={activeSection === key ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setActiveSection(key);
            }}
          >
            {sectionLabels[key]}
          </a>
        ))}
        <hr style={{ borderColor: "rgba(255,255,255,0.15)" }} />
        <a href="/" target="_blank">
          👁 عرض الصفحة
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLogout();
          }}
        >
          🚪 تسجيل الخروج
        </a>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1" style={{ background: "var(--bg)", padding: "2rem" }}>
        {/* Mobile nav */}
        <div className="d-md-none mb-3">
          <select
            className="form-select"
            value={activeSection}
            onChange={(e) => setActiveSection(e.target.value as AdminSection)}
          >
            {(Object.keys(sectionLabels) as AdminSection[]).map((key) => (
              <option key={key} value={key}>
                {sectionLabels[key]}
              </option>
            ))}
          </select>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <h4 className="fw-bold mb-0" style={{ color: "var(--primary)" }}>
            تحرير: {sectionLabels[activeSection]}
          </h4>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary btn-sm" onClick={handleReset}>
              إعادة تعيين
            </button>
            <button className="btn btn-admin-save" onClick={handleSave}>
              {saved ? "✓ تم الحفظ" : "حفظ التغييرات"}
            </button>
          </div>
        </div>

        {/* ===== HERO ===== */}
        {activeSection === "hero" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان الرئيسي</label>
              <input
                type="text"
                value={content.hero.title}
                onChange={(e) => updateField("hero.title", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>الوصف</label>
              <textarea
                rows={3}
                value={content.hero.description}
                onChange={(e) => updateField("hero.description", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>نص زر CTA</label>
              <input
                type="text"
                value={content.hero.ctaText}
                onChange={(e) => updateField("hero.ctaText", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* ===== PAIN ===== */}
        {activeSection === "pain" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <input
                type="text"
                value={content.pain.title}
                onChange={(e) => updateField("pain.title", e.target.value)}
              />
            </div>
            {content.pain.points.map((point, i) => (
              <div className="mb-3" key={i}>
                <label>نقطة {i + 1}</label>
                <input
                  type="text"
                  value={point}
                  onChange={(e) => updateArrayItem("pain.points", i, e.target.value)}
                />
              </div>
            ))}
            <div className="mb-3">
              <label>الخلاصة</label>
              <input
                type="text"
                value={content.pain.conclusion}
                onChange={(e) => updateField("pain.conclusion", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* ===== HOW WE WORK ===== */}
        {activeSection === "howWeWork" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <input
                type="text"
                value={content.howWeWork.title}
                onChange={(e) => updateField("howWeWork.title", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>العنوان الفرعي</label>
              <input
                type="text"
                value={content.howWeWork.subtitle}
                onChange={(e) => updateField("howWeWork.subtitle", e.target.value)}
              />
            </div>
            {content.howWeWork.steps.map((step, si) => (
              <div key={si} className="border rounded p-3 mb-3">
                <h6 className="fw-bold">المرحلة {si + 1}</h6>
                <div className="mb-2">
                  <label>عنوان المرحلة</label>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => updateField(`howWeWork.steps.${si}.title`, e.target.value)}
                  />
                </div>
                {step.items.map((item, ii) => (
                  <div className="mb-2" key={ii}>
                    <label>
                      بند {ii + 1}
                    </label>
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                        copy.howWeWork.steps[si].items[ii] = e.target.value;
                        setContent(copy);
                      }}
                    />
                  </div>
                ))}
              </div>
            ))}
            <div className="mb-3">
              <label>الخاتمة</label>
              <input
                type="text"
                value={content.howWeWork.footer}
                onChange={(e) => updateField("howWeWork.footer", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* ===== CASE STUDY ===== */}
        {activeSection === "caseStudy" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <input
                type="text"
                value={content.caseStudy.title}
                onChange={(e) => updateField("caseStudy.title", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>الوصف</label>
              <textarea
                rows={2}
                value={content.caseStudy.description}
                onChange={(e) => updateField("caseStudy.description", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>التحدي</label>
              <textarea
                rows={2}
                value={content.caseStudy.challenge}
                onChange={(e) => updateField("caseStudy.challenge", e.target.value)}
              />
            </div>
            {content.caseStudy.actions.map((action, i) => (
              <div className="mb-2" key={i}>
                <label>إجراء {i + 1}</label>
                <input
                  type="text"
                  value={action}
                  onChange={(e) => updateArrayItem("caseStudy.actions", i, e.target.value)}
                />
              </div>
            ))}
            <div className="mb-3 mt-3">
              <label>النتيجة</label>
              <textarea
                rows={2}
                value={content.caseStudy.result}
                onChange={(e) => updateField("caseStudy.result", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* ===== OTHER EXAMPLES ===== */}
        {activeSection === "otherExamples" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <input
                type="text"
                value={content.otherExamples.title}
                onChange={(e) => updateField("otherExamples.title", e.target.value)}
              />
            </div>
            {content.otherExamples.items.map((item, i) => (
              <div key={item.id} className="border rounded p-3 mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold mb-0">صورة {i + 1}</h6>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => {
                      const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                      copy.otherExamples.items = copy.otherExamples.items.filter(
                        (_, idx) => idx !== i
                      );
                      setContent(copy);
                    }}
                  >
                    حذف
                  </button>
                </div>
                <div className="mb-2">
                  <label>العنوان</label>
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => {
                      const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                      copy.otherExamples.items[i].label = e.target.value;
                      setContent(copy);
                    }}
                  />
                </div>
                <div className="mb-2">
                  <label>رابط الصورة</label>
                  <input
                    type="url"
                    value={item.imageUrl}
                    placeholder="https://..."
                    onChange={(e) => {
                      const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                      copy.otherExamples.items[i].imageUrl = e.target.value;
                      setContent(copy);
                    }}
                  />
                </div>
              </div>
            ))}
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => {
                const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                copy.otherExamples.items.push({
                  id: Date.now().toString(),
                  label: "عنوان جديد",
                  imageUrl: "",
                });
                setContent(copy);
              }}
            >
              + إضافة صورة جديدة
            </button>
          </div>
        )}

        {/* ===== TESTIMONIALS ===== */}
        {activeSection === "testimonials" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <input
                type="text"
                value={content.testimonials.title}
                onChange={(e) => updateField("testimonials.title", e.target.value)}
              />
            </div>
            {content.testimonials.items.map((item, i) => (
              <div key={item.id} className="border rounded p-3 mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold mb-0">شهادة {i + 1}</h6>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => {
                      const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                      copy.testimonials.items = copy.testimonials.items.filter(
                        (_, idx) => idx !== i
                      );
                      setContent(copy);
                    }}
                  >
                    حذف
                  </button>
                </div>
                <div className="mb-2">
                  <label>رابط الفيديو (embed)</label>
                  <input
                    type="url"
                    value={item.videoUrl}
                    placeholder="https://www.youtube.com/embed/..."
                    onChange={(e) => {
                      const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                      copy.testimonials.items[i].videoUrl = e.target.value;
                      setContent(copy);
                    }}
                  />
                </div>
                <div className="mb-2">
                  <label>نص الشهادة</label>
                  <textarea
                    rows={2}
                    value={item.text}
                    onChange={(e) => {
                      const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                      copy.testimonials.items[i].text = e.target.value;
                      setContent(copy);
                    }}
                  />
                </div>
              </div>
            ))}
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => {
                const copy = JSON.parse(JSON.stringify(content)) as ContentData;
                copy.testimonials.items.push({
                  id: Date.now().toString(),
                  videoUrl: "",
                  text: "",
                });
                setContent(copy);
              }}
            >
              + إضافة شهادة جديدة
            </button>
          </div>
        )}

        {/* ===== WHO IS IT FOR ===== */}
        {activeSection === "whoIsItFor" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <input
                type="text"
                value={content.whoIsItFor.title}
                onChange={(e) => updateField("whoIsItFor.title", e.target.value)}
              />
            </div>
            {content.whoIsItFor.checks.map((check, i) => (
              <div className="mb-2" key={i}>
                <label>شرط {i + 1}</label>
                <input
                  type="text"
                  value={check}
                  onChange={(e) => updateArrayItem("whoIsItFor.checks", i, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}

        {/* ===== PRICING ===== */}
        {activeSection === "pricing" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <input
                type="text"
                value={content.pricing.title}
                onChange={(e) => updateField("pricing.title", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>النص</label>
              <textarea
                rows={2}
                value={content.pricing.text}
                onChange={(e) => updateField("pricing.text", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* ===== FINAL CTA ===== */}
        {activeSection === "finalCta" && (
          <div className="admin-card">
            <div className="mb-3">
              <label>العنوان</label>
              <textarea
                rows={2}
                value={content.finalCta.title}
                onChange={(e) => updateField("finalCta.title", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>نص زر CTA</label>
              <input
                type="text"
                value={content.finalCta.ctaText}
                onChange={(e) => updateField("finalCta.ctaText", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>ملاحظة</label>
              <textarea
                rows={2}
                value={content.finalCta.note}
                onChange={(e) => updateField("finalCta.note", e.target.value)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
