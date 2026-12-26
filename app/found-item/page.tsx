"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    title: "কিছু পেয়েছি",
    intro: "কারও হারানো জিনিস পেলে এখানে জানান। সঠিক মানুষের কাছে ফিরিয়ে দিতে আপনি সাহায্য করতে পারেন।",
    stepsTitle: "কী করবেন",
    steps: [
      "জিনিসটির ছবি তুলুন, তবে ব্যক্তিগত তথ্য (যেমন কার্ডের নম্বর) যেন না দেখা যায়।",
      "কোথায় ও কখন পেয়েছেন তা লিখে রাখুন।",
      "জিনিসটি নিরাপদে রাখুন, আর মালিককে খোঁজার চেষ্টা করুন।",
      "জরুরি হলে থানায় বা ১৬১৩৫ নম্বরে জানান।",
    ],
    note: "এই পেজে ফর্মটি শীঘ্রই যোগ করা হবে।",
  },
  en: {
    title: "I Found Something",
    intro: "If you found someone's lost item, let us know here. You can help return it to the right person.",
    stepsTitle: "What to do",
    steps: [
      "Take a photo of the item, but make sure no personal details (like card numbers) are visible.",
      "Write down where and when you found it.",
      "Keep the item safe and try to find the owner.",
      "For urgent cases, inform the police or call 16135.",
    ],
    note: "A form for this page will be added soon.",
  },
};

export default function FoundItemPage() {
  const { lang, toggleLang } = useLanguage();
  const t = texts[lang];

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <div className="mx-auto max-w-xl space-y-6 p-5 pb-28">
        <div>
          <h1 className="text-3xl font-bold text-green-800">{t.title}</h1>
          <p className="mt-2 text-base leading-relaxed text-gray-600">{t.intro}</p>
        </div>

        <section>
          <h2 className="mb-3 text-xl font-bold text-green-700">{t.stepsTitle}</h2>
          <ol className="space-y-3">
            {t.steps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-xl bg-green-50 p-4 text-base text-gray-800">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-600 font-bold text-white">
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