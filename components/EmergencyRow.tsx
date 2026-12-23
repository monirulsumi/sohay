const emergencyText = {
  bn: {
    title: "জরুরি সেবা",
    items: ["অ্যাম্বুলেন্স", "রক্ত খুঁজুন", "ফায়ার সার্ভিস (১০২)", "পুলিশ (৯৯৯)", "শিশু সহায়তা (১০৯৮)"],
  },
  en: {
    title: "Emergency Services",
    items: ["Ambulance", "Find Blood", "Fire Service (102)", "Police (999)", "Child Helpline (1098)"],
  },
};

const items = [
  { icon: "🚑", href: "tel:999", color: "bg-red-600" },
  { icon: "🩸", href: "#", color: "bg-rose-700" },
  { icon: "🚒", href: "tel:102", color: "bg-orange-600" },
  { icon: "👮", href: "tel:999", color: "bg-blue-700" },
  { icon: "🧒", href: "tel:1098", color: "bg-green-700" },
];

export default function EmergencyRow({ lang }: { lang: "bn" | "en" }) {
  const t = emergencyText[lang];

  return (
    <section className="mx-auto mt-6 max-w-[1200px] rounded-2xl bg-red-200 p-4">
      <h2 className="mb-3 inline-block rounded-lg bg-green-600 px-4 py-2 text-xl font-bold text-white">
        {t.title}
      </h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {items.map((item, i) => (
          <a
            key={i}
            href={item.href}
            className={`${item.color} rounded-xl p-3 text-center font-bold text-white transition hover:-translate-y-1 hover:shadow-lg active:scale-95`}
          >
            <span className="block text-3xl">{item.icon}</span>
            {t.items[i]}
          </a>
        ))}
      </div>
    </section>
  );
}