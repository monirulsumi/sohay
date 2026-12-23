"use client";

import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import { cities } from "@/lib/cities";

export default function CitySelect({ lang }: { lang: "bn" | "en" }) {
  const [cityId, setCityId] = useState("dhaka");
  const [open, setOpen] = useState(false);

  const selected = cities.find((c) => c.id === cityId)!;

  return (
    <div className="relative z-50">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium text-green-800"
      >
        <MapPin className="h-4 w-4" />
        {lang === "bn" ? selected.bn : selected.en}
        <ChevronDown className="h-4 w-4" />
      </button>

      {open && (
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      )}

      {open && (
        <ul className="absolute right-0 top-full z-50 mt-2 max-h-80 w-48 overflow-y-auto rounded-xl bg-white p-2 shadow-lg">
          {cities.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => {
                  setCityId(c.id);
                  setOpen(false);
                }}
                className="w-full rounded-lg px-3 py-2 text-left text-base text-green-900 hover:bg-green-100"
              >
                {lang === "bn" ? c.bn : c.en}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}