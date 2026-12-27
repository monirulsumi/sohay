import Link from "next/link";

const emergencyText = {
  bn: {
    title: "জরুরি সেবা",
    items: [
      "অ্যাম্বুলেন্স",
      "রক্ত খুঁজুন",
      "ফায়ার সার্ভিস (১০২)",
      "পুলিশ (৯৯৯)",
      "শিশু সহায়তা (১০৯৮)",
      "নারী হেল্পলাইন (১০৯)",
    ],
  },
  en: {
    title: "Emergency Services",
    items: [
      "Ambulance",
      "Find Blood",
      "Fire Service (102)",
      "Police (999)",
      "Child Helpline (1098)",
      "Women Helpline (109)",
    ],
  },
};

// প্রতিটা বাটন সেবার বিবরণ পেজে নিয়ে যাবে, সেখান থেকে কল হবে
const items = [
  { icon: "🚑", id: "ambulance", color: "bg-red-600" },
  { icon: "🩸", id: "blood", color: "bg-rose-700" },
  { icon: "🚒", id: "fire", color: "bg-orange-600" },
  { icon: "👮", id: "police", color: "bg-blue-700" },
  { icon: "🧒", id: "child", color: "bg-green-700" },
  { icon: "👩", id: "women", color: "bg-purple-700" },
];

export default function EmergencyRow({ lang }: { lang: "bn" | "en" }) {
  const t = emergencyText[lang];

  return (
    <section className="mx-auto mt-6 max-w-[1200px] rounded-2xl bg-red-200 p-4">
      <h2 className="mb-3 inline-block rounded-lg bg-green-600 px-4 py-2 text-xl font-bold text-white">
        {t.title}
      </h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {items.map((item, i) => (
          <Link
            key={item.id}
            href={`/services/${item.id}`}
            className={`${item.color} rounded-xl p-3 text-center font-bold text-white transition hover:-translate-y-1 active:scale-95`}
          >
            <span className="block text-3xl" aria-hidden="true">
              {item.icon}
            </span>
            {t.items[i]}
          </Link>
        ))}
      </div>
    </section>
  );
}