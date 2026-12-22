const items = [
  { icon: "🚑", label: "অ্যাম্বুলেন্স", href: "tel:999", color: "bg-red-600" },
  { icon: "🩸", label: "রক্ত খুঁজুন", href: "#", color: "bg-rose-700" },
  { icon: "🚒", label: "ফায়ার সার্ভিস (১০২)", href: "tel:102", color: "bg-orange-600" },
  { icon: "👮", label: "পুলিশ (৯৯৯)", href: "tel:999", color: "bg-blue-700" },
  { icon: "🧒", label: "শিশু সহায়তা (১০৯৮)", href: "tel:1098", color: "bg-green-700" },
];

export default function EmergencyRow() {
  return (
    <section className="mx-auto mt-6 max-w-[1200px] rounded-2xl bg-red-200 p-4">
    <h2 className="mb-3 inline-block rounded-lg bg-red-300 px-4 py-2 text-xl font-bold text-red-500">জরুরি সেবা</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`${item.color} rounded-xl p-3 text-center font-bold text-white transition hover:-translate-y-1 hover:shadow-lg active:scale-95`}
          >
            <span className="block text-3xl">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </div>
    </section>
  );
}