"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface CategoryItem {
  title: string;
  scrapable: boolean;
  slug: string;
}

export default function NavLinksClient({
  categories,
}: {
  categories: CategoryItem[];
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    /* Horizontally scrollable on mobile, centered on desktop */
    <nav
      className="flex items-center gap-1 overflow-x-auto py-2 text-[13px] sm:text-[14px]
                 scrollbar-none sm:flex-wrap sm:justify-center"
      aria-label="Category navigation"
    >
      <Link
        href="/"
        aria-current={isHome ? "page" : undefined}
        className={`whitespace-nowrap px-2 py-1 transition-colors shrink-0 ${
          isHome
            ? "font-semibold text-red-700 border-b-2 border-red-600"
            : "text-gray-800 hover:text-red-500"
        }`}
      >
        হোম
      </Link>

      {categories.map((c) => {
        const href = `/Category/${c.slug}`;
        const isActive = pathname === href;

        return (
          <Link
            key={c.slug}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`whitespace-nowrap px-2 py-1 transition-colors shrink-0 ${
              isActive
                ? "font-semibold text-red-700 border-b-2 border-red-600"
                : "text-gray-800 hover:text-red-500"
            }`}
          >
            {c.title}
          </Link>
        );
      })}
    </nav>
  );
}
