"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Globe, Bell, Search } from "lucide-react";
import CitySelect from "./CitySelect";

const texts = {
  bn: {
    brand: "সহায়",
    tagline: "একে অপরের পাশে",
    searchPlaceholder: "সেবা খুঁজুন, যেমন: রক্ত, অ্যাম্বুলেন্স...",
    searchButton: "খুঁজুন",
    searchLabel: "সেবা খুঁজুন",
  },
  en: {
    brand: "Sohay",
    tagline: "Side by side",
    searchPlaceholder: "Search services, e.g. blood, ambulance...",
    searchButton: "Search",
    searchLabel: "Search services",
  },
};

type Props = {
  lang: "bn" | "en";
  onToggleLang?: () => void;
  notificationCount?: number;
};

export default function Header({ lang, onToggleLang, notificationCount = 0 }: Props) {
  const t = texts[lang];
  const router = useRouter();
  const [query, setQuery] = useState("");

  function runSearch() {
    if (query.trim() !== "") {
      router.push(`/services?q=${encodeURIComponent(query.trim())}`);
    }
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") runSearch();
  }

  return (
    <header className="sticky top-0 z-50 rounded-b-3xl border-b border-green-200 bg-green-600 px-4 py-2 text-white shadow-sm md:px-6">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 md:gap-3">
          <img src="/logo.png" alt="Sohay logo" className="h-14 w-14 object-contain md:h-20 md:w-20" />
          <div id="header-brand">
            <span className="text-2xl font-bold text-white md:text-3xl">{t.brand}</span>
            <p className="text-xs text-white md:text-sm">{t.tagline}</p>
          </div>
        </Link>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <div className="flex w-full max-w-xl items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-green-700" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKey}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchLabel}
                className="w-full rounded-full border-2 border-green-300 bg-white py-3 pl-12 pr-4 text-base text-gray-900 placeholder-gray-500 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200"
              />
            </div>
            <button
              type="button"
              onClick={runSearch}
              className="rounded-full bg-green-700 px-5 py-3 text-base font-semibold text-white transition duration-200 hover:bg-green-50 hover:text-green-700"
            >
              {t.searchButton}
            </button>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 md:gap-2">
          <Link
            href="/services"
            aria-label={t.searchLabel}
            className="rounded-full p-2 text-green-800 transition duration-200 hover:bg-green-100 md:hidden"
          >
            <Search className="h-6 w-6" />
          </Link>

          <CitySelect lang={lang} />

          <button
            id="language-button"
            type="button"
            onClick={() => onToggleLang?.()}
            className="flex items-center gap-1 rounded-full border border-green-200 bg-white px-3 py-2 text-sm font-medium text-green-800 transition duration-200 hover:bg-green-100 md:px-4"
          >
            <Globe className="h-4 w-4" />
            {lang === "bn" ? "বাংলা" : "English"}
          </button>

          <Link
            href="/notifications"
            id="notification-button"
            aria-label={lang === "bn" ? "নোটিফিকেশন" : "Notifications"}
            className="relative rounded-full p-2 bg-green-700 text-white transition duration-200 hover:bg-white hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          >
            <Bell className="h-6 w-6" />
            {notificationCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                {notificationCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}