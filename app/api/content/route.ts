import { NextResponse } from "next/server";
import getPool from "@/lib/db";
import defaultContent, { ContentData } from "@/content/defaultContent";
import { RowDataPacket, ResultSetHeader } from "mysql2";

/* ══════════════════════════════════════════════
   GET /api/content
   يجلب جميع أقسام المحتوى من قاعدة البيانات
   ══════════════════════════════════════════════ */
export async function GET() {
  try {
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT section_key, content FROM site_content"
    );

    // ابدأ من المحتوى الافتراضي ثم ادمج ما في قاعدة البيانات
    const merged: ContentData = JSON.parse(JSON.stringify(defaultContent));

    for (const row of rows) {
      const key = row.section_key as keyof ContentData;
      if (key in merged) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (merged as any)[key] =
          typeof row.content === "string"
            ? JSON.parse(row.content)
            : row.content;
      }
    }

    return NextResponse.json(merged);
  } catch (error) {
    console.error("GET /api/content error:", error);
    // fallback: أعد المحتوى الافتراضي إذا فشل الاتصال
    return NextResponse.json(defaultContent);
  }
}

/* ══════════════════════════════════════════════
   PUT /api/content
   يحفظ جميع أقسام المحتوى في قاعدة البيانات
   Body: ContentData (JSON)
   ══════════════════════════════════════════════ */
export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as ContentData;
    const pool = getPool();

    // حفظ كل قسم على حدة باستخدام UPSERT
    const sections = Object.keys(body) as (keyof ContentData)[];

    for (const key of sections) {
      const jsonValue = JSON.stringify(body[key]);
      await pool.query<ResultSetHeader>(
        `INSERT INTO site_content (section_key, content)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE content = VALUES(content)`,
        [key, jsonValue]
      );
    }

    return NextResponse.json({ success: true, message: "تم الحفظ بنجاح" });
  } catch (error) {
    console.error("PUT /api/content error:", error);
    return NextResponse.json(
      { success: false, message: "فشل في حفظ المحتوى" },
      { status: 500 }
    );
  }
}

/* ══════════════════════════════════════════════
   DELETE /api/content
   يحذف جميع المحتوى المخصص ويعيد للمحتوى الافتراضي
   ══════════════════════════════════════════════ */
export async function DELETE() {
  try {
    const pool = getPool();
    await pool.query("DELETE FROM site_content");
    return NextResponse.json({
      success: true,
      message: "تم إعادة التعيين",
    });
  } catch (error) {
    console.error("DELETE /api/content error:", error);
    return NextResponse.json(
      { success: false, message: "فشل في إعادة التعيين" },
      { status: 500 }
    );
  }
}
