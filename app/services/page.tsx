"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

type Lang = "bn" | "en";

const text = {
  bn: {
    title: "সকল সেবা",
    subtitle: "আপনার প্রয়োজনের সেবাটি বেছে নিন",
    search: "সেবা খুঁজুন",
    empty: "এই মুহূর্তে কোনো সেবা পাওয়া যায়নি",
  },
  en: {
    title: "All Services",
    subtitle: "Choose the service you need",
    search: "Search services",
    empty: "No services found right now",
  },
};

const RED = "border-red-200 bg-red-50 hover:bg-red-100";
const BLUE = "border-blue-200 bg-blue-50 hover:bg-blue-100";
const GREEN = "border-green-200 bg-green-50 hover:bg-green-100";
const ORANGE = "border-orange-200 bg-orange-50 hover:bg-orange-100";

const services = [
  { id: "ambulance", icon: "🚑", bn: "অ্যাম্বুলেন্স", en: "Ambulance", color: RED },
  { id: "blood", icon: "🩸", bn: "রক্ত খুঁজুন", en: "Find blood", color: RED },
  { id: "fire", icon: "🚒", bn: "ফায়ার সার্ভিস ১০২", en: "Fire service 102", color: RED },
  { id: "police", icon: "👮", bn: "পুলিশ ৯৯৯", en: "Police 999", color: RED },
  { id: "child", icon: "🧒", bn: "শিশু সহায়তা ১০৯৮", en: "Child helpline 1098", color: RED },
  { id: "lost", icon: "🔍", bn: "হারানো জিনিস", en: "Lost items", color: ORANGE },
  { id: "food", icon: "🍚", bn: "খাবার সহায়তা", en: "Food help", color: BLUE },
  { id: "clothes", icon: "👕", bn: "পোশাক সহায়তা", en: "Clothing help", color: BLUE },
  { id: "shelter", icon: "🏠", bn: "আশ্রয়", en: "Shelter", color: BLUE },
  { id: "elderly", icon: "🧓", bn: "বয়স্ক সেবা", en: "Elderly care", color: GREEN },
  { id: "volunteer", icon: "🤝", bn: "স্বেচ্ছাসেবক", en: "Volunteers", color: BLUE },
  { id: "health", icon: "🩺", bn: "স্বাস্থ্য তথ্য", en: "Health info", color: GREEN },
];

export default function ServicesPage() {
  const [lang, setLang] = useState<Lang>("bn");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("sohay-lang");
    if (saved === "en" || saved === "bn") {
      setLang(saved);
    }
  }, []);

  const t = text[lang];
  const search = query.trim().toLowerCase();

  const list = services.filter((s) => {
    const name = lang === "bn" ? s.bn : s.en;
    return name.toLowerCase().includes(search);
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header lang={lang} />

      <main className="mx-auto max-w-[1200px] p-4">
        <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
        <p className="mt-1 text-gray-600">{t.subtitle}</p>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
          className="mt-4 w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-green-600"
        />

        {list.length === 0 ? (
          <p className="mt-6 text-center text-gray-500">{t.empty}</p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {list.map((s) => (
              <li key={s.id}>
                <a
                  href="#"
                  className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center ${s.color}`}
                >
                  <span className="text-3xl" aria-hidden="true">
                    {s.icon}
                  </span>
                  <span className="font-semibold text-gray-800">
                    {lang === "bn" ? s.bn : s.en}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>

      <BottomNav lang={lang} />
    </div>
  );
}