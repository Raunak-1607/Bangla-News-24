import Link from "next/link";
import { AnimatedRedLine, RevealListItem, RevealSection } from "./MotionPrimitives";

interface MostReadArticle {
    id: string;
    title: string;
    category?: string;
}

const MostRead = async () => {
    const res = await fetch("https://news-api-v2.vercel.app/api/news/most-read", {
        next: { revalidate: 300 },
    });
    const data = await res.json();
    const mostRead: MostReadArticle[] = data.data;

    return (
        <RevealSection className="bg-white rounded-lg shadow-sm p-4 mt-4 lg:mt-0 lg:sticky lg:top-[152px]">
            {/* Heading */}
            <div className="mb-4">
                <h2 className="text-lg font-bold text-black">সর্বাধিক পঠিত</h2>
                <AnimatedRedLine className="mt-1" />
            </div>

            <ul className="flex flex-col">
                {mostRead.map((mr, i) => (
                    <li key={i} className="border-b border-gray-100 last:border-0">
                        <RevealListItem index={i}>
                            <Link
                                href={`/Details/${mr.id}`}
                                className="flex gap-3 items-start py-3 px-1 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                            >
                                {/* Number — always red */}
                                <span className="text-red-500 text-xl font-bold w-6 shrink-0 leading-tight select-none">
                                    {i + 1}
                                </span>
                                {/* Title — always dark, never inherits red */}
                                <p className="text-sm text-gray-800 leading-snug">
                                    {mr.title}
                                </p>
                            </Link>
                        </RevealListItem>
                    </li>
                ))}
            </ul>
        </RevealSection>
    );
};

export default MostRead;
