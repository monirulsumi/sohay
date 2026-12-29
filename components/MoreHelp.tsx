const moreHelpText = {
  bn: {
    title: "আরও সহায়তা",
    items: [
      "চিকিৎসা সহায়তা",
      "শিক্ষা সহায়তা",
      "বাসস্থান সহায়তা",
      "আইনি পরামর্শ",
      "খাবার ও পোশাক",
      "প্রতিবন্ধী সহায়তা",
      "স্বাস্থ্য ও মানসিক সহায়তা",
      "বিশুদ্ধ পানি সহায়তা",
      "দুর্যোগ সহায়তা",
      "স্বেচ্ছাসেবক দল",
    ],
  },
  en: {
    title: "More Help",
    items: [
      "Medical Help",
      "Education Help",
      "Shelter Help",
      "Legal Advice",
      "Food & Clothing",
      "Disability Support",
      "Health & Mental Support",
      "Clean Water Support",
      "Disaster Relief",
      "Volunteer Groups",
    ],
  },
};

const services = [
  { id: "medical", icon: "🩺" },
  { id: "education", icon: "🎓" },
  { id: "shelter", icon: "🏠" },
  { id: "legal", icon: "⚖️" },
  { id: "food", icon: "🍲" },
  { id: "disability", icon: "♿" },
  { id: "health-mental", icon: "💚" },
  { id: "water", icon: "💧" },
  { id: "disaster", icon: "🤲" },
  { id: "volunteer", icon: "👥" },
];

export default function MoreHelp({ lang }: { lang: "bn" | "en" }) {
  const t = moreHelpText[lang];

  return (
    <section className="mx-auto mt-6 max-w-[1200px] p-4">
      <h2 className="mb-3 inline-block rounded-lg bg-green-200 px-4 py-2 text-xl font-bold text-green-800">
        {t.title}
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {services.map((service, i) => (
          <a
            key={service.id}
            href={`/more-help/${service.id}`}
            className="rounded-xl border border-green-400 bg-green-100 p-3 text-center font-bold text-green-900 transition hover:-translate-y-1 hover:bg-green-300 hover:shadow-lg active:scale-95"
          >
            <span className="block text-3xl">{service.icon}</span>
            {t.items[i]}
          </a>
        ))}
      </div>
    </section>
  );
}