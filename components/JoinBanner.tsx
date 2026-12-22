const people = ["👨‍⚕️", "🧕", "👷", "👦"];

export default function JoinBanner() {
  return (
    <section className="mx-auto mt-6 flex max-w-[1200px] flex-col items-center gap-4 rounded-2xl border border-red-300 bg-red-100 from-green-50 to-green-200 p-5 text-center lg:flex-row lg:justify-between lg:text-left">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white text-6xl shadow">
        🌏
      </div>

      <div>
        <h2 className="text-2xl font-bold text-green-900">মানুষের পাশে, সবার জন্য</h2>
        <p className="text-green-800">একটি মানবিক সমাজ গড়তে, আসুন সবাই মিলে এগিয়ে আসি</p>
      </div>

      <div className="flex -space-x-3">
        {people.map((person) => (
          <span key={person} className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-green-600 bg-white text-4xl">
            {person}
          </span>
        ))}
      </div>

      <a href="#" className="shrink-0 rounded-full bg-green-800 px-7 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-green-900 active:scale-95">
        যোগ দিন →
      </a>
    </section>
  );
}