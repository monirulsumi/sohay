"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navText = {
  bn: ["হোম", "সকল সেবা", "নোটিফিকেশন", "বিশ্ব সহায়তা", "আমার অ্যাকাউন্ট"],
  en: ["Home", "All Services", "Notifications", "Global Help", "My Account"],
};

const links = [
  { icon: "🏠", href: "/" },
  { icon: "🔲", href: "#" },
  { icon: "🔔", href: "/notifications" },
  { icon: "🌐", href: "#" },
  { icon: "👤", href: "#" },
];

export default function BottomNav({ lang }: { lang: "bn" | "en" }) {
  const labels = navText[lang];
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 rounded-t-3xl bg-red-400 px-2 py-2 shadow-2xl">
      <div className="mx-auto grid max-w-[900px] grid-cols-5 gap-1">
        {links.map((link, index) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={index}
              href={link.href}
              className={`${
                isActive
                  ? "bg-green-600 text-white"
                  : "text-white hover:bg-green-400 hover:text-white"
              } rounded-2xl py-2 text-center text-xl font-bold transition active:scale-95`}
            >
              <span className="block text-2xl">{link.icon}</span>
              {labels[index]}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}