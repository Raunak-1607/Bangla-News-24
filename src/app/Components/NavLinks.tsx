import Link from 'next/link';
import React from 'react';

interface NavLinksProps {
    title: string;
    scrapable: boolean;
    slug: string;
}

const NavLinks = async () => {
    const res = await fetch("https://news-api-v2.vercel.app/api/categories", {
        next: { revalidate: 3600 },
    });
    const data = await res.json();
    const categories: NavLinksProps[] = data.data;
    const filtered = categories.filter((c) => c.scrapable);

    return (
        /* Horizontally scrollable on mobile, centered on desktop */
        <nav
            className="flex items-center gap-1 overflow-x-auto py-2 text-[13px] sm:text-[14px]
                       scrollbar-none sm:flex-wrap sm:justify-center"
            aria-label="Category navigation"
        >
            <Link
                href="/"
                className="whitespace-nowrap px-2 py-1 font-semibold text-red-700 hover:text-red-500 transition-colors shrink-0"
            >
                হোম
            </Link>
            {filtered.map((c, i) => (
                <Link
                    key={i}
                    href={`/Category/${c.slug}`}
                    className="whitespace-nowrap px-2 py-1 hover:text-red-500 transition-colors shrink-0"
                >
                    {c.title}
                </Link>
            ))}
        </nav>
    );
};

export default NavLinks;