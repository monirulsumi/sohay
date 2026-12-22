"use client";

import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import ActionButtons from "@/components/ActionButtons";
import EmergencyRow from "@/components/EmergencyRow";
import MoreHelp from "@/components/MoreHelp";

export default function Home() {
  const [lang, setLang] = useState<"bn" | "en">("bn");

  return (
    <main className="min-h-screen bg-white">
      <Header
        lang={lang}
        onToggleLang={() => setLang(lang === "bn" ? "en" : "bn")}
      />
      <SearchBar lang={lang} />
      <ActionButtons lang={lang} />
      <EmergencyRow />
      <MoreHelp />
    </main>
  );
}