-- ══════════════════════════════════════════════
--  Said Marketing — MySQL Init Script
--  يتم تشغيله تلقائياً عند أول تشغيل للحاوية
-- ══════════════════════════════════════════════

USE said_marketing;

-- ─── جدول محتوى الصفحة ──────────────────────
CREATE TABLE IF NOT EXISTS site_content (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  section_key VARCHAR(100) NOT NULL UNIQUE COMMENT 'مفتاح القسم مثل hero, pain, pricing',
  content     JSON         NOT NULL          COMMENT 'محتوى القسم بصيغة JSON',
  updated_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─── جدول معرض الأعمال ──────────────────────
CREATE TABLE IF NOT EXISTS gallery (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(255) NOT NULL          COMMENT 'عنوان العمل',
  image_url   TEXT         NOT NULL          COMMENT 'رابط الصورة',
  description TEXT                           COMMENT 'وصف العمل',
  sort_order  INT          DEFAULT 0,
  is_active   TINYINT(1)   DEFAULT 1,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─── جدول آراء العملاء ──────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  client_name VARCHAR(255) NOT NULL          COMMENT 'اسم العميل',
  role        VARCHAR(255)                   COMMENT 'المنصب أو الشركة',
  content     TEXT         NOT NULL          COMMENT 'نص الشهادة',
  rating      TINYINT      DEFAULT 5         COMMENT 'التقييم من 1 إلى 5',
  is_active   TINYINT(1)   DEFAULT 1,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─── جدول الرسائل / طلبات التواصل ──────────
CREATE TABLE IF NOT EXISTS contact_requests (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL          COMMENT 'اسم المرسل',
  email       VARCHAR(255)                   COMMENT 'البريد الإلكتروني',
  phone       VARCHAR(50)                    COMMENT 'رقم الهاتف',
  message     TEXT                           COMMENT 'نص الرسالة',
  is_read     TINYINT(1)   DEFAULT 0,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─── جدول إعدادات الموقع ─────────────────────
CREATE TABLE IF NOT EXISTS settings (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE   COMMENT 'مفتاح الإعداد',
  value       TEXT         NOT NULL          COMMENT 'قيمة الإعداد',
  updated_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─── بيانات أولية ────────────────────────────
INSERT INTO settings (setting_key, value) VALUES
  ('site_name',  'Said Marketing'),
  ('site_phone', '+968-XXXX-XXXX'),
  ('site_email', 'info@saidmarketing.om'),
  ('whatsapp',   '+96891234567')
ON DUPLICATE KEY UPDATE value = VALUES(value);
