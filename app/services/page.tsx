"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";
import { services } from "@/lib/services";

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

function ServicesContent() {
  const { lang, toggleLang } = useLanguage();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const t = text[lang];
  const search = query.trim().toLowerCase();

  const list = services.filter((s) => {
    const name = lang === "bn" ? s.bn : s.en;
    return name.toLowerCase().includes(search);
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header lang={lang} onToggleLang={toggleLang} />

      <main className="mx-auto max-w-[1200px] p-4">
        <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
        <p className="mt-1 text-gray-600">{t.subtitle}</p>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          className="mt-4 w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-green-600"
        />

        {list.length === 0 ? (
          <p className="mt-6 text-center text-gray-500">{t.empty}</p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {list.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services/${s.id}`}
                  className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center ${s.color}`}
                >
                  <span className="text-3xl" aria-hidden="true">
                    {s.icon}
                  </span>
                  <span className="font-semibold text-gray-800">
                    {lang === "bn" ? s.bn : s.en}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>

      <BottomNav />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={null}>
      <ServicesContent />
    </Suspense>
  );
}