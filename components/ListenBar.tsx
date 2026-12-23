"use client";

import { useState } from "react";

export default function ListenBar() {
  const [speaking, setSpeaking] = useState(false);

  function toggle() {
    window.speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const text = document.querySelector("main")?.innerText ?? "";
    const voice = new SpeechSynthesisUtterance(text);
    voice.lang = "bn-BD";
    voice.onend = () => setSpeaking(false);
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
          <h2 className="text-xl font-bold text-amber-900">এই পাতাটি শুনতে চান?</h2>
          <p className="text-amber-800">পড়তে কষ্ট হলে শুনে নিন</p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        className={`${speaking ? "bg-red-600 animate-pulse" : "bg-green-500"} rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg transition hover:scale-105 active:scale-95`}
      >
        {speaking ? "⏹ থামান" : "🔊 শুনুন"}
      </button>
    </section>
  );
}