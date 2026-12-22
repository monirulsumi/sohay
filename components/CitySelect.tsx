"use client";

import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";

const cities = ["ঢাকা", "চট্টগ্রাম", "রাজশাহী", "খুলনা", "বরিশাল", "সিলেট", "রংপুর", "ময়মনসিংহ"];

export default function CitySelect() {
  const [city, setCity] = useState("ঢাকা");
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium text-green-800"
      >
        <MapPin className="h-4 w-4" />
        {city}
        <ChevronDown className="h-4 w-4" />
      </button>

      {open && (
        <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
      )}

      {open && (
        <ul className="absolute right-0 z-20 mt-2 w-48 rounded-xl bg-white p-2 shadow-lg">
          {cities.map((name) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => {
                  setCity(name);
                  setOpen(false);
                }}
                className="w-full rounded-lg px-3 py-2 text-left text-base text-green-900 hover:bg-green-100"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}