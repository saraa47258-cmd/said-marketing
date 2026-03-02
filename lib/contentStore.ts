"use client";

import defaultContent, { ContentData } from "@/content/defaultContent";

const STORAGE_KEY = "said_marketing_content";

/* ──────────────────────────────────────────────
   localStorage helpers (fallback سريع)
   ────────────────────────────────────────────── */
export function getContent(): ContentData {
  if (typeof window === "undefined") return defaultContent;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as ContentData;
      return { ...defaultContent, ...parsed };
    }
  } catch {
    // fallback to default
  }
  return defaultContent;
}

export function saveContent(data: ContentData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetContent(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

/* ──────────────────────────────────────────────
   API helpers (MySQL via /api/content)
   ────────────────────────────────────────────── */
export async function fetchContent(): Promise<ContentData> {
  try {
    const res = await fetch("/api/content", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as ContentData;
      // حفظ محلياً أيضاً للسرعة
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      }
      return { ...defaultContent, ...data };
    }
  } catch {
    // fallback to localStorage
  }
  return getContent();
}

export async function saveContentToAPI(data: ContentData): Promise<boolean> {
  try {
    // حفظ في localStorage فوراً
    saveContent(data);

    const res = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch {
    // تم الحفظ محلياً على الأقل
    return false;
  }
}

export async function resetContentFromAPI(): Promise<boolean> {
  try {
    resetContent();
    const res = await fetch("/api/content", { method: "DELETE" });
    return res.ok;
  } catch {
    return false;
  }
}
