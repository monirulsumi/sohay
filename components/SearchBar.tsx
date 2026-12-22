import { Search } from "lucide-react";

type Props = {
  lang: "bn" | "en";
};

const placeholders = {
  bn: "কীভাবে সাহায্য চান? এখানে লিখুন...",
  en: "How can we help you? Type here...",
};

export default function SearchBar({ lang }: Props) {
  return (
    <div className="sticky top-0 z-30 bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center px-6 py-4">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-l-full border-3 border-r-0 border-green-600 bg-white px-5 py-3">
          <Search className="h-6 w-6 shrink-0 text-green-700" />
          <input
            type="text"
            placeholder={placeholders[lang]}
            className="min-w-0 flex-1 bg-transparent text-lg text-gray-900 placeholder:text-gray-500 outline-none"
          />
        </div>
        <button
          aria-label={lang === "bn" ? "খুঁজুন" : "Search"}
          className="flex h-[58px] w-20 shrink-0 items-center justify-center rounded-r-full border-3 border-green-700 bg-green-700 text-white transition hover:bg-green-800 active:scale-95"
        >
          <Search className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}