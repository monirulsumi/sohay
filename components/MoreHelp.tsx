const services = [
  { icon: "🩺", label: "চিকিৎসা সহায়তা" },
  { icon: "🎓", label: "শিক্ষা সহায়তা" },
  { icon: "🏠", label: "বাসস্থান সহায়তা" },
  { icon: "⚖️", label: "আইনি পরামর্শ" },
  { icon: "🍲", label: "খাবার ও পোশাক" },
  { icon: "♿", label: "প্রতিবন্ধী সহায়তা" },
  { icon: "💚", label: "স্বাস্থ্য ও মানসিক সহায়তা" },
  { icon: "💧", label: "বিশুদ্ধ পানি সহায়তা" },
  { icon: "🤲", label: "দুর্যোগ সহায়তা" },
  { icon: "👥", label: "স্বেচ্ছাসেবক দল" },
];

export default function MoreHelp() {
  return (
    <section className="mx-auto mt-6 max-w-[1200px] p-4">
      <h2 className="mb-3 inline-block rounded-lg bg-green-200 px-4 py-2 text-xl font-bold text-green-800">আরও সহায়তা</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {services.map((service) => (
          <a
            key={service.label}
            href="#"
            className="rounded-xl border border-green-400 bg-green-100 p-3 text-center font-bold text-green-900 transition hover:-translate-y-1 hover:bg-green-300 hover:shadow-lg active:scale-95"
          >
            <span className="block text-3xl">{service.icon}</span>
            {service.label}
          </a>
        ))}
      </div>
    </section>
  );
}