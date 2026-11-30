import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    AnimatedRedLine,
    RevealCard,
    RevealSection,
} from '@/app/Components/MotionPrimitives';

interface Article {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    imageAlt?: string;
    category?: string;
    lastPublished?: string;
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://news-api-v2.vercel.app/api/category/${id}`, {
        next: { revalidate: 300 },
    });

    if (!res.ok) {
        return (
            <div className="text-center mt-16 text-red-500 px-4">
                এই বিভাগের খবর লোড করা যায়নি।
            </div>
        );
    }

    const text = await res.text();
    let data: { title?: string; data?: Article[] };
    try {
        data = JSON.parse(text);
    } catch {
        return (
            <div className="text-center mt-16 text-red-500 px-4">
                ডেটা পার্স করতে সমস্যা হয়েছে।
            </div>
        );
    }

    const categoryNews: Article[] = data.data ?? [];

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Section Heading */}
            <RevealSection className="mb-6">
                <h1 className="text-xl sm:text-2xl font-bold text-black mb-2">
                    {data.title ?? "বিভাগ"}
                </h1>
                <AnimatedRedLine />
            </RevealSection>

            {categoryNews.length === 0 ? (
                <p className="text-center text-gray-500 mt-10">এই বিভাগে কোনো খবর নেই।</p>
            ) : (
                /*
                  Mobile : 1 col
                  Tablet : 2 col
                  Desktop: 3 col
                */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {categoryNews.map((article, index) => {
                        const date = article.lastPublished
                            ? new Date(article.lastPublished).toLocaleString("bn-BD", {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              })
                            : "";

                        return (
                            <RevealCard key={index} index={index} className="h-full">
                                <Link
                                    href={`/Details/${article.id}`}
                                    className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow duration-300 h-full group"
                                >
                                    <figure className="overflow-hidden">
                                        <Image
                                            src={article.imageUrl}
                                            alt={article.imageAlt ?? article.title}
                                            width={500}
                                            height={300}
                                            className="w-full h-48 sm:h-56 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                    </figure>

                                    <div className="card-body p-4">
                                        {article.category && (
                                            <p className="text-red-500 text-xs font-semibold uppercase tracking-wide">
                                                {article.category}
                                            </p>
                                        )}

                                        <h2 className="card-title text-sm sm:text-base group-hover:text-red-500 transition-colors leading-snug">
                                            {article.title}
                                        </h2>

                                        {article.description && (
                                            <p className="text-[12px] text-[#525252] line-clamp-2">
                                                {article.description}
                                            </p>
                                        )}

                                        {date && (
                                            <div className="card-actions justify-end mt-1">
                                                <p className="text-[#6B6B6B] text-[10px]">{date}</p>
                                            </div>
                                        )}
                                    </div>
                                </Link>
                            </RevealCard>
                        );
                    })}
                </div>
            )}
        </div>
    );
}