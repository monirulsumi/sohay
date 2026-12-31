"use client";

import { useState } from "react";

const listenText = {
  bn: {
    title: "এই পাতাটি শুনতে চান?",
    subtitle: "পড়তে কষ্ট হলে শুনে নিন",
    listen: "🔊 শুনুন",
    stop: "⏹ থামান",
    voiceLang: "bn-BD",
  },
  en: {
    title: "Want to listen to this page?",
    subtitle: "If reading is hard, just listen",
    listen: "🔊 Listen",
    stop: "⏹ Stop",
    voiceLang: "en-US",
  },
};

export default function ListenBar({ lang }: { lang: "bn" | "en" }) {
  const [speaking, setSpeaking] = useState(false);
  const t = listenText[lang];

  function toggle() {
    // ব্রাউজার যদি এই ফিচার সমর্থন না করে, কিছু না করা
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }

    const text = document.querySelector("main")?.innerText ?? "";
    const voice = new SpeechSynthesisUtterance(text);
    voice.lang = t.voiceLang;
    voice.onend = () => setSpeaking(false);
    voice.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(voice);
    setSpeaking(true);
  }

  return (
    <section className="mx-auto mt-5 mb-28 flex max-w-[1200px] flex-col items-center gap-4 rounded-2xl bg-green-200 from-amber-100 to-yellow-200 p-5 shadow-md sm:flex-row sm:justify-between">
      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-3xl shadow">
          🎧
        </span>
        <div>
          <h2 className="text-xl font-bold text-amber-900">{t.title}</h2>
          <p className="text-amber-800">{t.subtitle}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        className={`${speaking ? "bg-red-600 animate-pulse" : "bg-green-500"} rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg transition hover:scale-105 active:scale-95`}
      >
        {speaking ? t.stop : t.listen}
      </button>
    </section>
  );
}