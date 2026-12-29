"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";
import { moreHelpItems } from "@/lib/moreHelp";

export default function MoreHelpPage() {
    const params = useParams<{ id: string }>();
    const { lang } = useLanguage();

    const item = moreHelpItems.find((x) => x.id === params.id);

    if (!item) {
        return (
            <main className="mx-auto max-w-[1200px] p-6">
                <p>{lang === "bn" ? "এই সেবাটি পাওয়া যায়নি।" : "This service was not found."}</p>
                <Link href="/" className="mt-4 inline-block text-green-700 underline">
                    {lang === "bn" ? "হোমে ফিরে যান" : "Back to home"}
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-[1200px] p-6">
            <h1 className="mb-4 text-2xl font-bold text-green-800">{item.title[lang]}</h1>
            <p className="mb-6 rounded-xl bg-green-50 p-4 text-green-900">
                {lang === "bn"
                    ? "এই সেবাটি শীঘ্রই আসছে। যাচাই করা তথ্য যোগ হলে এখানে নম্বর ও সংস্থার তালিকা দেখাবে।"
                    : "This service is coming soon. Verified numbers and organisations will appear here."}
            </p>
            <Link href="/" className="text-green-700 underline">
                {lang === "bn" ? "হোমে ফিরে যান" : "Back to home"}
            </Link>
        </main>
    );
}