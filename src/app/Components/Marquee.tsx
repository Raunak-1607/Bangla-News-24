import Link from "next/link";
import MarqueeText from "react-marquee-text";
import "react-marquee-text/dist/styles.css";

interface NewsItem {
    id: string;
    title: string;
}

const Marquee = async () => {
    const res = await fetch("https://news-api-v2.vercel.app/api/news", {
        next: { revalidate: 120 },
    });
    const data = await res.json();
    const topNews: NewsItem[] = data.data;

    return (
        <div className="bg-red-500">
            <div className="container mx-auto flex items-center">
                <span className="py-2 px-3 bg-red-800 text-white rounded-3xl text-sm shrink-0 whitespace-nowrap">
                    সর্বশেষ
                </span>
                <MarqueeText
                    direction="right"
                    duration={15}
                    className="bg-red-500 text-white py-2"
                >
                    {topNews.slice(0, 10).map((tp, i) => (
                        <Link
                            key={i}
                            href={`/Details/${tp.id}`}
                            className="inline-flex items-center mx-2 hover:underline"
                        >
                            <span className="mx-2 select-none">•</span>
                            <span>{tp.title}</span>
                        </Link>
                    ))}
                </MarqueeText>
            </div>
        </div>
    );
};

export default Marquee;