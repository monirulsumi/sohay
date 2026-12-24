"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

type Lang = "bn" | "en";

type LanguageContextType = {
  lang: Lang;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "bn",
  toggleLang: () => {},
});

const STORAGE_KEY = "sohay-lang";

// ভাষা বদলালে এই নামে একটা সংকেত পাঠানো হবে
const CHANGE_EVENT = "sohay-lang-change";

// ভাষা বদলানো শুনে থাকার ব্যবস্থা
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

// ব্রাউজার থেকে এখনকার ভাষা পড়া
function getSnapshot(): Lang {
  return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "bn";
}

// সার্ভারে সবসময় বাংলা ধরা হবে
function getServerSnapshot(): Lang {
  return "bn";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleLang() {
    const next: Lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}