"use client";

import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    title: "সাহায্য চাই",
    intro: "আপনার প্রয়োজনে আমরা পাশে আছি। নিচ থেকে যা দরকার তা বেছে নিন।",
    emergencyTitle: "এখনই বিপদ হলে",
    emergencyNote: "জরুরি অবস্থায় প্রথমে এই নম্বরগুলোতে ফোন করুন।",
    call: "কল করুন",
    servicesTitle: "কোন সেবা লাগবে",
    servicesNote: "সকল সেবা পাতায় গিয়ে নিজের প্রয়োজন বেছে নিন।",
    seeServices: "সকল সেবা দেখুন",
    emergency: [
      { label: "পুলিশ, ফায়ার ও অ্যাম্বুলেন্স", number: "999" },
      { label: "আগুন লাগলে (ফায়ার সার্ভিস)", number: "102" },
      { label: "শিশুর সহায়তা", number: "1098" },
    ],
  },
  en: {
    title: "Need Help",
    intro: "We are here for you. Choose what you need below.",
    emergencyTitle: "If it is an emergency now",
    emergencyNote: "In an emergency, call these numbers first.",
    call: "Call",
    servicesTitle: "What help do you need",
    servicesNote: "Go to All Services and choose what you need.",
    seeServices: "See all services",
    emergency: [
      { label: "Police, fire and ambulance", number: "999" },
      { label: "Fire (fire service)", number: "102" },
      { label: "Child help", number: "1098" },
    ],
  },
};

export default function NeedHelpPage() {
  const { lang, toggleLang } = useLanguage();
  const t = texts[lang];

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <div className="mx-auto max-w-xl space-y-6 p-5 pb-28">
        <div>
          <h1 className="text-3xl font-bold text-red-700">{t.title}</h1>
          <p className="mt-2 text-base leading-relaxed text-gray-600">{t.intro}</p>
        </div>

        <section className="rounded-2xl bg-red-50 p-5">
          <h2 className="text-xl font-bold text-red-700">{t.emergencyTitle}</h2>
          <p className="mt-1 text-sm text-gray-600">{t.emergencyNote}</p>

          <div className="mt-4 space-y-3">
            {t.emergency.map((item) => (
              <a
                key={item.number}
                href={`tel:${item.number}`}
                className="flex items-center justify-between rounded-xl bg-red-600 p-4 text-white transition hover:bg-red-700 active:scale-95"
              >
                <span className="text-base">{item.label}</span>
                <span className="text-xl font-bold">
                  {t.call} {item.number}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-red-700">{t.servicesTitle}</h2>
          <p className="mt-1 text-sm text-gray-600">{t.servicesNote}</p>
          <Link
            href="/services"
            className="mt-4 flex items-center justify-center rounded-xl border-2 border-red-600 p-4 text-lg font-bold text-red-700 transition hover:bg-red-50"
          >
            {t.seeServices}
          </Link>
        </section>
      </div>

      <BottomNav />
    </main>
  );
}