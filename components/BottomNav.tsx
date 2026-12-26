"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";

const navText = {
  bn: ["হোম", "সকল সেবা", "নোটিফিকেশন", "বিশ্ব সহায়তা", "আমার অ্যাকাউন্ট"],
  en: ["Home", "All Services", "Notifications", "Global Help", "My Account"],
};

const links = [
  { icon: "🏠", href: "/" },
  { icon: "🔲", href: "/services" },
  { icon: "🔔", href: "/notifications" },
  { icon: "🌐", href: "/global-help" },
  { icon: "👤", href: "#" },
];

// হোম (/) শুধু নিজের পেজে সক্রিয় হবে, বাকিগুলো নিজের পথ বা তার ভেতরের পেজেও
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function BottomNav() {
  const { lang } = useLanguage();
  const labels = navText[lang];
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 rounded-t-3xl border-t border-gray-200 bg-white px-2 py-2">
      <div className="mx-auto grid max-w-[900px] grid-cols-5 gap-1">
        {links.map((link, index) => {
          const active = isActive(pathname, link.href);

          return (
            <Link
              key={link.href + index}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`${
                active
                  ? "bg-green-600 text-white"
                  : "text-gray-700 hover:bg-green-50"
              } rounded-2xl py-2 text-center text-sm font-semibold transition active:scale-95`}
            >
              <span className="block text-xl">{link.icon}</span>
              {labels[index]}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}