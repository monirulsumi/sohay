"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { services } from "@/lib/services";

type Props = {
  lang: "bn" | "en";
};

const placeholders = {
  bn: "কীভাবে সাহায্য চান? এখানে লিখুন...",
  en: "How can we help you? Type here...",
};

const notFound = {
  bn: "এই নামে কোনো সেবা পাওয়া যায়নি। অন্য শব্দ লিখে দেখুন।",
  en: "No service found with this name. Try another word.",
};

export default function SearchBar({ lang }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const matches = q
    ? services.filter((s) =>
        (lang === "bn" ? s.bn : s.en).toLowerCase().includes(q)
      )
    : [];

  function goTo(id: string) {
    setOpen(false);
    setQuery("");
    router.push(`/services/${id}`);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (matches.length > 0) {
      goTo(matches[0].id);
    } else {
      setOpen(true);
    }
  }

  return (
    <div className="sticky top-0 z-30 bg-white">
      <form
        onSubmit={handleSubmit}
        className="relative mx-auto flex max-w-[1200px] items-center px-6 py-4"
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-l-full border-2 border-r-0 border-green-600 bg-white px-5 py-3">
          <Search className="h-6 w-6 shrink-0 text-green-700" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            placeholder={placeholders[lang]}
            aria-label={placeholders[lang]}
            className="min-w-0 flex-1 bg-transparent text-lg text-gray-900 placeholder:text-gray-500 outline-none"
          />
        </div>
        <button
          type="submit"
          aria-label={lang === "bn" ? "খুঁজুন" : "Search"}
          className="flex h-[58px] w-20 shrink-0 items-center justify-center rounded-r-full border-2 border-green-700 bg-green-700 text-white transition hover:bg-green-800 active:scale-95"
        >
          <Search className="h-6 w-6" />
        </button>

        {open && q && (
          <div className="absolute left-6 right-6 top-full z-40 mt-1 max-h-80 overflow-y-auto rounded-2xl border border-gray-200 bg-white p-2">
            {matches.length === 0 ? (
              <p className="p-3 text-gray-600">{notFound[lang]}</p>
            ) : (
              <ul>
                {matches.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onMouseDown={() => goTo(s.id)}
                      className="flex w-full items-center gap-3 rounded-xl p-3 text-left text-gray-800 hover:bg-green-50"
                    >
                      <span className="text-2xl" aria-hidden="true">
                        {s.icon}
                      </span>
                      <span className="text-lg font-semibold">
                        {lang === "bn" ? s.bn : s.en}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </form>
    </div>
  );
}