import Image from "next/image";
import Link from "next/link";
import logo from "../assets/logo.webp";

interface Category {
  title: string;
  slug: string;
  scrapable: boolean;
}

const Footer = async () => {
  const res = await fetch("https://news-api-v2.vercel.app/api/categories", {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const categories: Category[] = (data.data as Category[]).filter(
    (c) => c.scrapable
  );

  const year = new Date().getFullYear().toLocaleString("bn-BD");

  return (
    <footer className="bg-[#1a1a1a] text-gray-300 mt-12">
      {/* Top red accent bar */}
      <div className="h-1 w-full bg-red-600" />

      <div className="container mx-auto px-4 py-10">
        {/* ── 3-column grid on desktop, stacked on mobile ── */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* ── Col 1: Brand ── */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src={logo} alt="Bangla News 24 logo" height={40} width={50} />
              <div>
                <p className="text-xl font-bold text-white">Bangla News 24</p>
                <p className="text-xs text-gray-400">সত্য ও নির্ভরযোগ্য সংবাদ</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              বাংলা নিউজ ২৪ — আপনার বিশ্বস্ত বাংলা সংবাদ মাধ্যম। সর্বশেষ দেশ-বিদেশের খবর,
              রাজনীতি, খেলাধুলা, বিনোদন ও আরও অনেক কিছু।
            </p>

            {/* Social icons (plain SVG, no extra deps) */}
            <div className="flex gap-4 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12A10 10 0 1 0 12 22v-7.09h-2V12h2v-1.64c0-2 1.19-3.1 3.01-3.1.87 0 1.78.16 1.78.16v1.95h-1c-.99 0-1.3.61-1.3 1.24V12h2.22l-.35 2.91H14.5V22A10 10 0 0 0 22 12z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="text-gray-400 hover:text-sky-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.38.47A3.01 3.01 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8A3.01 3.01 0 0 0 2.62 19.93C4.5 20.4 12 20.4 12 20.4s7.5 0 9.38-.47a3.01 3.01 0 0 0 2.12-2.13A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.52V8.48L15.5 12l-5.75 3.52z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* ── Col 2: Category links ── */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-b border-red-600 pb-2">
              বিভাগসমূহ
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-red-400 transition-colors">
                  হোম
                </Link>
              </li>
              {categories.slice(0, 10).map((cat, i) => (
                <li key={i}>
                  <Link
                    href={`/Category/${cat.slug}`}
                    className="hover:text-red-400 transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Quick links + contact ── */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-b border-red-600 pb-2">
              দ্রুত লিঙ্ক
            </h3>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link href="/SignUp" className="hover:text-red-400 transition-colors">
                  নিবন্ধন করুন
                </Link>
              </li>
              <li>
                <Link href="/SignIn" className="hover:text-red-400 transition-colors">
                  লগইন করুন
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  আমাদের সম্পর্কে
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  যোগাযোগ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  গোপনীয়তা নীতি
                </a>
              </li>
            </ul>

            <h3 className="text-white font-bold text-base mb-3">যোগাযোগ</h3>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>📧 info@banglanews24.com</li>
              <li>📞 +৮৮ ০১৭০০-০০০০০০</li>
              <li>📍 ঢাকা, বাংলাদেশ</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {year} Bangla News 24. সর্বস্বত্ব সংরক্ষিত।</p>
          <p>
            তৈরি করেছেন{" "}
            <span className="text-red-500 font-semibold">Bangla News 24 Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
