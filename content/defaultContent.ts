export interface ContentData {
  hero: {
    title: string;
    description: string;
    ctaText: string;
  };
  pain: {
    title: string;
    points: string[];
    conclusion: string;
  };
  howWeWork: {
    title: string;
    subtitle: string;
    steps: {
      title: string;
      items: string[];
    }[];
    footer: string;
  };
  caseStudy: {
    title: string;
    description: string;
    challenge: string;
    actions: string[];
    result: string;
  };
  otherExamples: {
    title: string;
    items: {
      id: string;
      label: string;
      imageUrl: string;
    }[];
  };
  testimonials: {
    title: string;
    items: {
      id: string;
      videoUrl: string;
      text: string;
    }[];
  };
  whoIsItFor: {
    title: string;
    checks: string[];
  };
  pricing: {
    title: string;
    text: string;
  };
  finalCta: {
    title: string;
    ctaText: string;
    note: string;
  };
  navbar: {
    brand: string;
    links: { label: string; href: string }[];
  };
  footer: {
    text: string;
    links: { label: string; href: string }[];
  };
}

const defaultContent: ContentData = {
  hero: {
    title: "نبني لك نظام تسويق واضح… ثم نديره معك.",
    description:
      "نساعد الشركات في عُمان على الانتقال من تسويق عشوائي إلى نظام منظم يعتمد على التخطيط، التنفيذ، وقياس النتائج.",
    ctaText: "احجز مكالمة تشخيص",
  },
  pain: {
    title: "معظم الشركات لا تعاني من قلة الجهد… بل من غياب النظام.",
    points: [
      "نشر مستمر بدون خطة واضحة",
      "إعلانات بدون قياس دقيق",
      "نتائج غير مستقرة",
      "قرارات تسويقية مبنية على الاجتهاد",
    ],
    conclusion: "النتيجة: حركة كثيرة… ونمو غير ثابت.",
  },
  howWeWork: {
    title: "كيف نعمل",
    subtitle: "نطبق نموذج عمل من ثلاث مراحل واضحة",
    steps: [
      {
        title: "التخطيط",
        items: [
          "تحليل النشاط والسوق",
          "تحديد أهداف 90 يوم",
          "بناء استراتيجية محتوى وإعلانات",
        ],
      },
      {
        title: "التنفيذ",
        items: [
          "إنتاج محتوى احترافي",
          "إدارة الحملات الإعلانية",
          "إدارة الحسابات الرقمية",
        ],
      },
      {
        title: "القياس والتحسين",
        items: [
          "تقارير أداء شهرية",
          "تحليل النتائج",
          "تحسين مستمر للحملات",
        ],
      },
    ],
    footer: "لسنا جهة تنفيذ منفصلة… نحن شريك نمو.",
  },
  caseStudy: {
    title: "دراسة حالة مميزة – مطابخ ستوزا الايطالية",
    description: "نشاط تجاري متخصص في تصميم وتنفيذ المطابخ.",
    challenge:
      "عدم استقرار في طلبات عروض الأسعار رغم وجود حركة وتفاعل.",
    actions: [
      "إعادة هيكلة الرسائل الإعلانية",
      "إنتاج محتوى يخدم قرار الشراء",
      "بناء منصة جديدة",
      "إدارة حملات موجهة بدقة",
      "متابعة وتحليل النتائج شهريًا",
    ],
    result:
      "تحسن في جودة العملاء المحتملين واستقرار أكبر في تدفق الطلبات خلال 90 يوم.",
  },
  otherExamples: {
    title: "نماذج مختارة أخرى",
    items: [
      { id: "1", label: "عيادة أسنان متعددة الفروع", imageUrl: "" },
      { id: "2", label: "عيادة أسنان متعددة الفروع", imageUrl: "" },
      { id: "3", label: "عيادة أسنان متعددة الفروع", imageUrl: "" },
      { id: "4", label: "جهة حكومية", imageUrl: "" },
      { id: "5", label: "جهة حكومية", imageUrl: "" },
      { id: "6", label: "جهة حكومية", imageUrl: "" },
    ],
  },
  testimonials: {
    title: "شهادات العملاء",
    items: [
      {
        id: "1",
        videoUrl: "",
        text: "كنا نصرف بدون رؤية واضحة… اليوم لدينا أرقام ونظام واضح للعمل.",
      },
    ],
  },
  whoIsItFor: {
    title: "لمن يناسب هذا النموذج؟",
    checks: [
      "نشاط قائم",
      "صاحب قرار مباشر",
      "ميزانية إعلانية مستقلة",
      "رغبة في شراكة لا تقل عن 3 أشهر",
    ],
  },
  pricing: {
    title: "الاستثمار",
    text: "الاستثمار يبدأ من 800 ريال شهريًا (لا يشمل الميزانية الإعلانية)",
  },
  finalCta: {
    title: "إذا كنت تبحث عن نظام واضح لإدارة وتسريع نمو نشاطك:",
    ctaText: "احجز مكالمة تشخيص",
    note: "مدة المكالمة 30 دقيقة لمراجعة وضعك الحالي وتحديد مدى مناسبة النموذج",
  },
  navbar: {
    brand: "Said Marketing",
    links: [
      { label: "الرئيسية", href: "#hero" },
      { label: "المشكلة", href: "#pain" },
      { label: "كيف نعمل", href: "#how-we-work" },
      { label: "دراسة حالة", href: "#case-study" },
      { label: "نماذج", href: "#examples" },
      { label: "شهادات", href: "#testimonials" },
      { label: "الاستثمار", href: "#pricing" },
    ],
  },
  footer: {
    text: "© 2026 Said Marketing — جميع الحقوق محفوظة",
    links: [
      { label: "الرئيسية", href: "#hero" },
      { label: "كيف نعمل", href: "#how-we-work" },
      { label: "دراسة حالة", href: "#case-study" },
      { label: "الاستثمار", href: "#pricing" },
      { label: "تواصل معنا", href: "#final-cta" },
    ],
  },
};

export default defaultContent;
