"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    title: "নোটিফিকেশন",
    empty: "এখনো কোনো নতুন নোটিফিকেশন নেই।",
  },
  en: {
    title: "Notifications",
    empty: "No new notifications yet.",
  },
};

export default function NotificationsPage() {
  const { lang, toggleLang } = useLanguage();
  const t = texts[lang];

  return (
    <main className="min-h-screen bg-white">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <div className="p-6 pb-28">
        <h1 className="text-2xl font-bold text-green-800">{t.title}</h1>
        <p className="mt-4 text-gray-600">{t.empty}</p>
      </div>

      <BottomNav lang={lang} />
    </main>
  );
}