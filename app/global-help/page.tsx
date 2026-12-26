"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    title: "বিশ্ব সহায়তা",
    intro: "বিদেশে থাকা বাংলাদেশি ও বিদেশ ভ্রমণকারীদের জন্য দরকারি নম্বর ও তথ্য।",
    emergencyTitle: "বিদেশে বিপদে",
    emergencyNote:
      "প্রতিটি দেশের জরুরি নম্বর আলাদা। যে দেশে আছেন সেখানকার জরুরি নম্বরে ফোন করুন। বাংলাদেশের ৯৯৯ বিদেশে কাজ করে না।",
    workersTitle: "প্রবাসী কর্মীদের হেল্পলাইন",
    workers: [
      { label: "বাংলাদেশের ভেতর থেকে (টোল-ফ্রি, ২৪ ঘণ্টা)", number: "16135", tel: "16135" },
      { label: "বিদেশ থেকে", number: "+880 9610102030", tel: "+8809610102030" },
    ],
    saudiTitle: "সৌদি আরবে থাকলে (রিয়াদ দূতাবাস)",
    saudiNote: "নম্বরগুলো সৌদি আরবের ভেতর থেকে কাজ করবে।",
    saudi: [
      { label: "শ্রম বিষয়ক (টোল-ফ্রি)", number: "8001000125", tel: "8001000125" },
      { label: "পাসপোর্ট বিষয়ক (টোল-ফ্রি)", number: "8001000126", tel: "8001000126" },
      { label: "কূটনৈতিক শাখা (টোল-ফ্রি)", number: "8001000124", tel: "8001000124" },
    ],
    stuckTitle: "আটকে পড়লে কী করবেন",
    stuckSteps: [
      "নিরাপদ জায়গায় যান এবং পাসপোর্ট ও জরুরি কাগজপত্র সাথে রাখুন।",
      "নিকটস্থ বাংলাদেশ দূতাবাস বা হাইকমিশনে যোগাযোগ করুন।",
      "পরিবারের একজন বিশ্বস্ত মানুষকে আপনার অবস্থা জানান।",
    ],
    callHint: "নম্বরে ক্লিক করলে সরাসরি ফোন করা যাবে",
  },
  en: {
    title: "Global Help",
    intro: "Useful numbers and information for Bangladeshis abroad and travelers.",
    emergencyTitle: "In an emergency abroad",
    emergencyNote:
      "Emergency numbers differ by country. Call the emergency number of the country you are in. Bangladesh's 999 does not work abroad.",
    workersTitle: "Migrant worker helpline",
    workers: [
      { label: "From inside Bangladesh (toll-free, 24 hours)", number: "16135", tel: "16135" },
      { label: "From abroad", number: "+880 9610102030", tel: "+8809610102030" },
    ],
    saudiTitle: "If you are in Saudi Arabia (Riyadh Embassy)",
    saudiNote: "These numbers work from inside Saudi Arabia.",
    saudi: [
      { label: "Labour matters (toll-free)", number: "8001000125", tel: "8001000125" },
      { label: "Passport matters (toll-free)", number: "8001000126", tel: "8001000126" },
      { label: "Diplomatic wing (toll-free)", number: "8001000124", tel: "8001000124" },
    ],
    stuckTitle: "What to do if you are stuck",
    stuckSteps: [
      "Move to a safe place and keep your passport and important documents with you.",
      "Contact the nearest Bangladesh Embassy or High Commission.",
      "Tell a trusted family member about your situation.",
    ],
    callHint: "Tap a number to call directly",
  },
};

type Contact = { label: string; number: string; tel: string };

function ContactCard({ item, color }: { item: Contact; color: string }) {
  return (
    <a
      href={`tel:${item.tel}`}
      className={`block rounded-xl border-l-4 ${color} bg-white p-4 shadow-none ring-1 ring-gray-200 hover:bg-gray-50`}
    >
      <p className="text-sm text-gray-600">{item.label}</p>
      <p className="mt-1 text-xl font-bold text-gray-900">{item.number}</p>
    </a>
  );
}

export default function GlobalHelpPage() {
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
          <p className="mt-2 text-base text-gray-600">{t.intro}</p>
        </div>

        <section className="rounded-2xl bg-red-50 p-5">
          <h2 className="text-xl font-bold text-red-700">{t.emergencyTitle}</h2>
          <p className="mt-2 text-base leading-relaxed text-gray-700">{t.emergencyNote}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-blue-700">{t.workersTitle}</h2>
          <div className="space-y-3">
            {t.workers.map((item) => (
              <ContactCard key={item.tel} item={item} color="border-blue-600" />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-green-700">{t.saudiTitle}</h2>
          <p className="mb-3 mt-1 text-sm text-gray-500">{t.saudiNote}</p>
          <div className="space-y-3">
            {t.saudi.map((item) => (
              <ContactCard key={item.tel} item={item} color="border-green-600" />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-orange-700">{t.stuckTitle}</h2>
          <ol className="space-y-3">
            {t.stuckSteps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-xl bg-orange-50 p-4 text-base text-gray-800">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-600 font-bold text-white">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <p className="text-center text-sm text-gray-500">{t.callHint}</p>
      </div>

      <BottomNav lang={lang} />
    </main>
  );
}