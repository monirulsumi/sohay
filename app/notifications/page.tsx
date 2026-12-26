"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    title: "বিশ্ব সহায়তা",
    intro: "বিদেশে থাকা বাংলাদেশি ও বিদেশ ভ্রমণকারীদের জন্য সহায়তা।",
    emergencyTitle: "বিদেশে বিপদে কোথায় ফোন করবেন",
    emergencyEmpty: "নম্বরগুলো সরকারি সূত্রে যাচাই করে শীঘ্রই যোগ করা হবে।",
    workersTitle: "প্রবাসী কর্মীদের সহায়তা",
    workersEmpty: "সরকারি হেল্পলাইনের তথ্য শীঘ্রই যোগ করা হবে।",
    stuckTitle: "আটকে পড়লে কী করবেন",
    stuckSteps: [
      "নিরাপদ জায়গায় যান এবং নিজের পাসপোর্ট ও জরুরি কাগজপত্র সাথে রাখুন।",
      "নিকটস্থ বাংলাদেশ দূতাবাস বা হাইকমিশনে যোগাযোগ করুন।",
      "পরিবারের একজন বিশ্বস্ত মানুষকে আপনার অবস্থা জানান।",
    ],
  },
  en: {
    title: "Global Help",
    intro: "Support for Bangladeshis living abroad and travelers.",
    emergencyTitle: "Who to call in an emergency abroad",
    emergencyEmpty: "Numbers will be added soon after checking official sources.",
    workersTitle: "Support for migrant workers",
    workersEmpty: "Official helpline information will be added soon.",
    stuckTitle: "What to do if you are stuck",
    stuckSteps: [
      "Move to a safe place and keep your passport and important documents with you.",
      "Contact the nearest Bangladesh Embassy or High Commission.",
      "Tell a trusted family member about your situation.",
    ],
  },
};

export default function GlobalHelpPage() {
  const { lang, toggleLang } = useLanguage();
  const t = texts[lang];

  return (
    <main className="min-h-screen bg-white">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <div className="space-y-8 p-6 pb-28">
        <div>
          <h1 className="text-2xl font-bold text-green-800">{t.title}</h1>
          <p className="mt-2 text-gray-600">{t.intro}</p>
        </div>

        <section>
          <h2 className="text-lg font-semibold text-red-700">{t.emergencyTitle}</h2>
          <p className="mt-2 text-gray-600">{t.emergencyEmpty}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-blue-700">{t.workersTitle}</h2>
          <p className="mt-2 text-gray-600">{t.workersEmpty}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700">{t.stuckTitle}</h2>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-gray-700">
            {t.stuckSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>

      <BottomNav lang={lang} />
    </main>
  );
}