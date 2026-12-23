"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import ActionButtons from "@/components/ActionButtons";
import EmergencyRow from "@/components/EmergencyRow";
import MoreHelp from "@/components/MoreHelp";
import JoinBanner from "@/components/JoinBanner";
import ListenBar from "@/components/ListenBar";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  const [lang, setLang] = useState<"bn" | "en">("bn");

  // পেজ খোলার সময় সেভ করা ভাষা পড়া
  useEffect(() => {
    const saved = localStorage.getItem("sohay-lang");
    if (saved === "en" || saved === "bn") {
      setLang(saved);
    }
  }, []);

  // ভাষা বদলানোর সময় নতুন ভাষা সেভ করা
  const toggleLang = () => {
    const next = lang === "bn" ? "en" : "bn";
    setLang(next);
    localStorage.setItem("sohay-lang", next);
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header lang={lang} onToggleLang={toggleLang} />
        <SearchBar lang={lang} />
      </div>
      <ActionButtons lang={lang} />
      <EmergencyRow lang={lang} />
      <MoreHelp lang={lang} />
      <JoinBanner lang={lang} />
      <ListenBar lang={lang} />
      <BottomNav lang={lang} />
    </main>
  );
}