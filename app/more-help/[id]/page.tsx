"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";
import { moreHelpItems } from "@/lib/moreHelp";

const texts = {
  bn: {
    notFound: "এই সেবাটি পাওয়া যায়নি।",
    soon: "এই সেবাটি শীঘ্রই আসছে",
    soonDesc: "যাচাই করা নম্বর ও সংস্থার তালিকা যোগ হলে এখানে দেখানো হবে।",
    emergencyTitle: "জরুরি অবস্থায়",
    emergencyBtn: "৯৯৯ এ কল করুন",
    emergencyDesc: "জীবন বিপন্ন হলে আগে কল করুন।",
    back: "হোমে ফিরে যান",
    loading: "লোড হচ্ছে...",
  },
  en: {
    notFound: "This service was not found.",
    soon: "This service is coming soon",
    soonDesc: "Verified numbers and organisations will appear here.",
    emergencyTitle: "In an emergency",
    emergencyBtn: "Call 999",
    emergencyDesc: "If someone's life is at risk, call first.",
    back: "Back to home",
    loading: "Loading...",
  },
};

function MoreHelpContent() {
  const params = useParams<{ id: string }>();
  const { lang, toggleLang } = useLanguage();
  const t = texts[lang];

  const item = moreHelpItems.find((x) => x.id === params.id);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-sm">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <div className="mx-auto max-w-[1200px] space-y-6 p-6 pb-28">
        {!item ? (
          <div className="rounded-2xl bg-white p-6 border border-gray-200">
            <p className="mb-4 text-gray-700">{t.notFound}</p>
            <Link href="/" className="font-semibold text-green-700 underline">
              {t.back}
            </Link>
          </div>
        ) : (
          <>
            <section className="rounded-2xl bg-white p-6 border border-gray-200">
              <h1 className="text-2xl font-bold text-green-800">{item.title[lang]}</h1>
              <p className="mt-2 text-lg font-semibold text-gray-800">{t.soon}</p>
              <p className="mt-1 text-gray-600">{t.soonDesc}</p>
            </section>

            <section className="rounded-2xl border border-red-200 bg-red-50 p-6">
              <h2 className="text-lg font-bold text-red-700">{t.emergencyTitle}</h2>
              <p className="mt-1 mb-4 text-gray-700">{t.emergencyDesc}</p>
              <a
                href="tel:999"
                className="inline-block rounded-xl bg-red-600 px-6 py-3 text-lg font-bold text-white hover:bg-red-700"
              >
                {t.emergencyBtn}
              </a>
            </section>

            <div>
              <Link
                href="/"
                className="inline-block rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
              >
                {t.back}
              </Link>
            </div>
          </>
        )}
      </div>

      <BottomNav />
    </main>
  );
}

export default function MoreHelpPage() {
  const { lang } = useLanguage();

  return (
    <Suspense fallback={<main className="p-6">{texts[lang].loading}</main>}>
      <MoreHelpContent />
    </Suspense>
  );
}