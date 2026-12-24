"use client";

import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import ActionButtons from "@/components/ActionButtons";
import EmergencyRow from "@/components/EmergencyRow";
import MoreHelp from "@/components/MoreHelp";
import JoinBanner from "@/components/JoinBanner";
import ListenBar from "@/components/ListenBar";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/lib/LanguageContext";

export default function Home() {
  const { lang, toggleLang } = useLanguage();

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