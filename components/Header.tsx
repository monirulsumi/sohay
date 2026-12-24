"use client";

import { Globe, Bell } from "lucide-react";
import CitySelect from "./CitySelect";

const texts = {
  bn: { brand: "সহায়", tagline: "একে অপরের পাশে" },
  en: { brand: "Sohay", tagline: "Side by side" },
};

type Props = {
  lang: "bn" | "en";
  onToggleLang: () => void;
  notificationCount?: number;
};

export default function Header({ lang, onToggleLang, notificationCount = 0 }: Props) {
  const t = texts[lang];

  return (
    <header className="sticky top-0 z-50 rounded-b-3xl bg-green-700 px-6 py-2 text-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Sohay logo" className="h-20 w-20 shrink-0 object-contain" />
          <div id="header-brand">
            <span className="text-3xl font-bold">{t.brand}</span>
            <p className="text-sm">{t.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <CitySelect lang={lang} />

          <button
            id="language-button"
            onClick={onToggleLang}
            className="flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium text-green-800 transition duration-200 hover:scale-105 hover:bg-green-100 hover:shadow-lg"
          >
            <Globe className="h-4 w-4" />
            {lang === "bn" ? "বাংলা" : "English"}
          </button>

           <a
            href="/notifications"
            id="notification-button"
            className="relative rounded-full p-2 transition duration-200 hover:scale-110 hover:bg-green-800"
          >
            <Bell className="h-7 w-7" />
            {notificationCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold">
                {notificationCount}
              </span>
            )}
             </a>
        </div>
      </div>
    </header>
  );
}