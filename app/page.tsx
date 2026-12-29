"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ActionButtons from "@/components/ActionButtons";
import EmergencyRow from "@/components/EmergencyRow";
import MoreHelp from "@/components/MoreHelp";
import JoinBanner from "@/components/JoinBanner";
import ListenBar from "@/components/ListenBar";
import { useLanguage } from "@/lib/LanguageContext";

export default function Home() {
  const { lang, toggleLang } = useLanguage();

  return (
    <main className="min-h-screen bg-white">
      <Header lang={lang} onToggleLang={toggleLang} />

      <div className="mx-auto max-w-[1200px] space-y-8 p-4 pb-28 md:p-6">
        <ActionButtons />
        <EmergencyRow lang={lang} />
        <MoreHelp lang={lang} />
        <JoinBanner lang={lang} />
      </div>

      <ListenBar lang={lang} />
      <BottomNav />
    </main>
  );
}