"use client";

import { MapPin, Globe, ChevronDown, Bell } from "lucide-react";

const texts = {
  bn: {
    brand: "সহায়",
    tagline: "একে অপরের পাশে",
    city: "ঢাকা",
  },
  en: {
    brand: "Sohay",
    tagline: "Side by side",
    city: "Dhaka",
  },
};

type Props = {
  lang: "bn" | "en";
  onToggleLang: () => void;
};

export default function Header({ lang, onToggleLang }: Props) {
  const t = texts[lang];

  return (
    <header className="bg-green-700 px-6 py-4 text-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between">
        <div className="flex items-center gap-3">
          <Globe className="h-12 w-12" />
          <div id="header-brand">
            <span className="text-3xl font-bold">{t.brand}</span>
            <p className="text-sm">{t.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="city-button"
            className="flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium text-green-800 transition duration-200 hover:scale-105 hover:bg-green-100 hover:shadow-lg"
          >
            <MapPin className="h-4 w-4" />
            {t.city}
            <ChevronDown className="h-4 w-4" />
          </button>

          <button
            id="language-button"
            onClick={onToggleLang}
            className="flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium text-green-800 transition duration-200 hover:scale-105 hover:bg-green-100 hover:shadow-lg"
          >
            <Globe className="h-4 w-4" />
            {lang === "bn" ? "বাংলা" : "English"}
          </button>

          <button
            id="notification-button"
            className="relative rounded-full p-2 transition duration-200 hover:scale-110 hover:bg-green-800"
          >
            <Bell className="h-7 w-7" />
            <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}