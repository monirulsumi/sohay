"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    title: "কিছু হারিয়েছি",
    intro: "কিছু হারিয়ে গেলে এখানে জানান। কেউ পেলে যেন আপনার কাছে ফিরিয়ে দিতে পারে, সেজন্য সাহায্য নিন।",
    stepsTitle: "কী করবেন",
    steps: [
      "যেখানে শেষবার ছিল সেখানে ভালো করে খুঁজুন।",
      "জিনিসটির বিবরণ ও একটি ছবি (ব্যক্তিগত তথ্য ছাড়া) প্রস্তুত রাখুন।",
      "থানায় একটি সাধারণ ডায়েরি (জিডি) করে রাখতে পারেন।",
      "জরুরি হলে ১৬১৩৫ নম্বরে যোগাযোগ করতে পারেন।",
    ],
    note: "এই পেজে ফর্মটি শীঘ্রই যোগ করা হবে।",
  },
  en: {
    title: "I Lost Something",
    intro: "If you have lost something, let us know here. Get help so that someone who finds it can return it to you.",
    stepsTitle: "What to do",
    steps: [
      "Search carefully where you last had it.",
      "Prepare a description and a photo of the item (without personal details).",
      "You can file a General Diary (GD) report at the police station.",
      "For urgent help, you can call 16135.",
    ],
    note: "A form for this page will be added soon.",
  },
};

export default function LostItemPage() {
  const { lang, toggleLang } = useLanguage();
  const t = texts[lang];

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <div className="mx-auto max-w-xl space-y-6 p-5 pb-28">
        <div>
          <h1 className="text-3xl font-bold text-orange-700">{t.title}</h1>
          <p className="mt-2 text-base leading-relaxed text-gray-600">{t.intro}</p>
        </div>

        <section>
          <h2 className="mb-3 text-xl font-bold text-orange-700">{t.stepsTitle}</h2>
          <ol className="space-y-3">
            {t.steps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-xl bg-orange-50 p-4 text-base text-gray-800">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-600 font-bold text-white">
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
      </div>

      <BottomNav />
    </main>
  );
}