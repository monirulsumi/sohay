"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";
import { services } from "@/lib/services";

// প্রতিটা সেবার বিবরণ। ৯৯৯, ১০২, ১০৯ ও ১০৯৮ নম্বর সরকারি সূত্রে যাচাই করা হয়েছে।
const details: Record<string, { bn: string; en: string; phone?: string }> = {
  ambulance: {
    bn: "জরুরি অবস্থায় অ্যাম্বুলেন্সের জন্য ৯৯৯ নম্বরে যোগাযোগ করুন।",
    en: "For an ambulance in an emergency, call 999.",
    phone: "999",
  },
  blood: {
    bn: "জরুরি রক্তের প্রয়োজনে রক্তদাতা খোঁজার সেবা এখানে আসবে।",
    en: "Blood donor search for urgent needs will be available here.",
  },
  fire: {
    bn: "আগুন লাগলে ফায়ার সার্ভিসে যোগাযোগ করুন।",
    en: "In case of fire, contact the fire service.",
    phone: "102",
  },
  police: {
    bn: "জরুরি পুলিশ সহায়তার জন্য যোগাযোগ করুন।",
    en: "Call for urgent police help.",
    phone: "999",
  },
  child: {
    bn: "শিশুর নিরাপত্তা ও সহায়তার জন্য যোগাযোগ করুন।",
    en: "Contact for child safety and support.",
    phone: "1098",
  },
  women: {
    bn: "নারী নির্যাতনের শিকার হলে বা বিপদে পড়লে সহায়তার জন্য যোগাযোগ করুন।",
    en: "If a woman faces violence or danger, contact for help.",
    phone: "109",
  },
  lost: {
    bn: "হারানো জিনিসের খোঁজ ও তথ্য দেওয়ার সেবা এখানে আসবে।",
    en: "Lost and found information will be available here.",
  },
  food: {
    bn: "খাবার সহায়তার তথ্য ও আবেদনের ব্যবস্থা এখানে আসবে।",
    en: "Food help information and requests will be available here.",
  },
  clothes: {
    bn: "পোশাক সহায়তার তথ্য এখানে আসবে।",
    en: "Clothing help information will be available here.",
  },
  shelter: {
    bn: "আশ্রয়ের তথ্য ও সহায়তা এখানে আসবে।",
    en: "Shelter information and support will be available here.",
  },
  elderly: {
    bn: "বয়স্কদের যত্ন ও সহায়তার তথ্য এখানে আসবে।",
    en: "Elderly care information will be available here.",
  },
  volunteer: {
    bn: "স্বেচ্ছাসেবক হিসেবে যুক্ত হওয়ার তথ্য এখানে আসবে।",
    en: "Information on joining as a volunteer will be available here.",
  },
  health: {
    bn: "স্বাস্থ্য বিষয়ক প্রাথমিক তথ্য এখানে আসবে।",
    en: "Basic health information will be available here.",
  },
};

const text = {
  bn: {
    back: "← সকল সেবায় ফিরুন",
    call: "কল করুন",
    soon: "এই সেবার পূর্ণ তথ্য শীঘ্রই যোগ করা হবে।",
    notFound: "এই সেবাটি পাওয়া যায়নি।",
  },
  en: {
    back: "← Back to all services",
    call: "Call now",
    soon: "Full details for this service will be added soon.",
    notFound: "This service was not found.",
  },
};

// আসল কাজ এই কম্পোনেন্টে। URL থেকে id এখানে পড়া হয়।
function ServiceDetailContent() {
  const { lang, toggleLang } = useLanguage();
  const params = useParams<{ id: string }>();
  const t = text[lang];

  const service = services.find((s) => s.id === params.id);
  const info = details[params.id];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header lang={lang} onToggleLang={toggleLang} />

      <main className="mx-auto max-w-300 p-4">
        <Link
          href="/services"
          className="inline-block rounded-full px-3 py-2 font-medium text-green-700 hover:bg-green-50"
        >
          {t.back}
        </Link>

        {!service ? (
          <p className="mt-6 text-center text-gray-500">{t.notFound}</p>
        ) : (
          <section className={`mt-4 rounded-2xl border p-6 ${service.color}`}>
            <div className="flex items-center gap-3">
              <span className="text-5xl" aria-hidden="true">
                {service.icon}
              </span>
              <h1 className="text-2xl font-bold text-gray-800">
                {lang === "bn" ? service.bn : service.en}
              </h1>
            </div>

            <p className="mt-4 text-lg text-gray-700">
              {info ? info[lang] : t.soon}
            </p>

            {info?.phone && (
              <a
                href={`tel:${info.phone}`}
                className="mt-6 flex w-full items-center justify-center rounded-2xl bg-red-600 py-4 text-xl font-bold text-white transition hover:bg-red-700 active:scale-95"
              >
                {t.call} {info.phone}
              </a>
            )}
          </section>
        )}
      </main>

      <BottomNav />
    </div>
  );
}

// বাইরের পেজ: ভেতরের কম্পোনেন্টকে Suspense দিয়ে মুড়ে দেওয়া হয়েছে
export default function ServiceDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <ServiceDetailContent />
    </Suspense>
  );
}