"use client";

import { useState } from "react";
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

  return (
    <main className="min-h-screen bg-white">
      <div className="sticky top-0 z-30 bg-white pb-3 shadow-md">
        <Header
          lang={lang}
          onToggleLang={() => setLang(lang === "bn" ? "en" : "bn")}
        />
        <SearchBar lang={lang} />
      </div>
      <ActionButtons lang={lang} />
      <EmergencyRow />
      <MoreHelp />
      <JoinBanner />
      <ListenBar />
      <BottomNav lang={lang} />
    </main>
  );
}