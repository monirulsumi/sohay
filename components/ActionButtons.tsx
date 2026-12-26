"use client";

import Link from "next/link";
import { ArrowRight, Hand, Gift, Search, PackageOpen } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const texts = {
  bn: {
    needHelp: "সাহায্য চাই",
    needHelpSub: "আপনার প্রয়োজনে পাশে আমরা",
    giveHelp: "সাহায্য করতে চাই",
    giveHelpSub: "মানবতার কাজে এগিয়ে আসুন",
    found: "কিছু পেয়েছি",
    foundSub: "যা পেয়েছেন তা জানান",
    lost: "কিছু হারিয়েছি",
    lostSub: "হারানো জিনিস খুঁজুন",
  },
  en: {
    needHelp: "Need Help",
    needHelpSub: "We are here for you",
    giveHelp: "Want to Help",
    giveHelpSub: "Step forward for humanity",
    found: "I Found Something",
    foundSub: "Let us know what you found",
    lost: "I Lost Something",
    lostSub: "Search for lost items",
  },
};

function ArrowBadge() {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/25 transition group-hover:bg-white/40">
      <ArrowRight className="h-5 w-5 text-white" />
    </span>
  );
}

export default function ActionButtons() {
  const { lang } = useLanguage();
  const t = texts[lang];

  const cards = [
    {
      id: "need-help",
      href: "/need-help",
      title: t.needHelp,
      sub: t.needHelpSub,
      color: "bg-red-600 hover:bg-red-700",
      icon: Hand,
    },
    {
      id: "give-help",
      href: "/give-help",
      title: t.giveHelp,
      sub: t.giveHelpSub,
      color: "bg-blue-600 hover:bg-blue-700",
      icon: Gift,
    },
    {
      id: "found-item",
      href: "/found-item",
      title: t.found,
      sub: t.foundSub,
      color: "bg-green-600 hover:bg-green-700",
      icon: PackageOpen,
    },
    {
      id: "lost-item",
      href: "/lost-item",
      title: t.lost,
      sub: t.lostSub,
      color: "bg-orange-500 hover:bg-orange-600",
      icon: Search,
    },
  ];

  return (
    <div className="mx-auto grid max-w-300 grid-cols-1 gap-4 px-6 py-6 md:grid-cols-2">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.id}
            id={card.id}
            href={card.href}
            className={`group flex items-center justify-between rounded-2xl p-6 text-left text-white transition duration-200 hover:scale-[1.02] ${card.color}`}
          >
            <div className="flex items-center gap-4">
              <Icon className="h-12 w-12" />
              <div>
                <p className="text-2xl font-bold">{card.title}</p>
                <p className="text-sm">{card.sub}</p>
              </div>
            </div>
            <ArrowBadge />
          </Link>
        );
      })}
    </div>
  );
}