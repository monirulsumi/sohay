const links = [
  { icon: "🏠", label: "হোম" },
  { icon: "🔲", label: "সকল সেবা" },
  { icon: "🔔", label: "নোটিফিকেশন" },
  { icon: "🌐", label: "বিশ্ব সহায়তা" },
  { icon: "👤", label: "আমার অ্যাকাউন্ট" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 rounded-t-3xl bg-red-300 px-2 py-2 shadow-2xl">
      <div className="mx-auto grid max-w-[900px] grid-cols-5 gap-1">
        {links.map((link, index) => (
          <a key={link.label} href="#"
            className={`${index === 0 ? "bg-green-600 text-white" : "text-green-900 hover:bg-green-400  hover:text-white"} rounded-2xl py-2 text-center text-xl font-bold transition active:scale-95`}>
            <span className="block text-2xl">{link.icon}</span>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}