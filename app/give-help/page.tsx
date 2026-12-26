"use client";

import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    title: "সাহায্য করতে চাই",
    intro: "আপনার সময়, জ্ঞান বা সামর্থ্য দিয়ে কারও পাশে দাঁড়াতে পারেন। নিচ থেকে বেছে নিন।",
    stepsTitle: "কীভাবে সাহায্য করতে পারেন",
    steps: [
      "রক্ত দিতে চাইলে রক্তদাতা হিসেবে নিজেকে যুক্ত করুন।",
      "স্বেচ্ছাসেবক হিসেবে সময় দিতে পারেন।",
      "খাবার, পোশাক বা টাকা দিয়ে সহায়তা করতে পারেন।",
      "কারও কাছে সঠিক তথ্য পৌঁছে দিতে পারেন।",
    ],
    note: "স্বেচ্ছাসেবক ও রক্তদাতা নিবন্ধনের ফর্ম শীঘ্রই যোগ করা হবে।",
    seeServices: "সকল সেবা দেখুন",
  },
  en: {
    title: "I Want to Help",
    intro: "You can stand by someone with your time, knowledge or ability. Choose below.",
    stepsTitle: "How you can help",
    steps: [
      "If you want to give blood, join as a blood donor.",
      "You can give your time as a volunteer.",
      "You can help with food, clothes or money.",
      "You can share correct information with someone.",
    ],
    note: "The volunteer and blood donor registration form will be added soon.",
    seeServices: "See all services",
  },
};

export default function GiveHelpPage() {
  const { lang, toggleLang } = useLanguage();
  const t = texts[lang];

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <div className="mx-auto max-w-xl space-y-6 p-5 pb-28">
        <div>
          <h1 className="text-3xl font-bold text-blue-700">{t.title}</h1>
          <p className="mt-2 text-base leading-relaxed text-gray-600">{t.intro}</p>
        </div>

        <section>
          <h2 className="mb-3 text-xl font-bold text-blue-700">{t.stepsTitle}</h2>
          <ol className="space-y-3">
            {t.steps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-xl bg-blue-50 p-4 text-base text-gray-800">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <p className="rounded-xl border border-gray-200 bg-white p-4 text-center text-sm text-gray-500">
          {t.note}
        </p>

        <Link
          href="/services"
          className="flex items-center justify-center rounded-xl border-2 border-blue-600 p-4 text-lg font-bold text-blue-700 transition hover:bg-blue-50"
        >
          {t.seeServices}
        </Link>
      </div>

      <BottomNav />
    </main>
  );
}