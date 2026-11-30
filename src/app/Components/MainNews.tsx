
import Image from "next/image";
import Link from "next/link";
import {
  ParallaxImage,
  RevealCard,
  RevealListItem,
} from "./MotionPrimitives";

interface MainNewsProps {
    imageUrl: string;
    imageAlt: string;
    title: string;
    description: string;
    lastPublished: string;
    id: string;
}

const MainNews = ({ mainNews, latestNews }: { mainNews: MainNewsProps; latestNews: MainNewsProps[] }) => {
    const date = new Date(mainNews.lastPublished).toLocaleString("bn-BD", {
        dateStyle: "medium",
        timeStyle: "short",
    });

    return (
        /*
          Mobile : stack vertically
          lg     : side-by-side (main card + headline list)
        */
        <div className="flex flex-col lg:flex-row gap-4">
            {/* Hero card */}
            <RevealCard index={0} className="lg:flex-1">
                <Link href={`Details/${mainNews.id}`} className="block group">
                    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <figure className="overflow-hidden">
                            <ParallaxImage offset={14} className="w-full h-48 sm:h-64">
                                <Image
                                    src={mainNews.imageUrl}
                                    alt={mainNews.imageAlt}
                                    width={800}
                                    height={450}
                                    className="w-full h-48 sm:h-64 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                />
                            </ParallaxImage>
                        </figure>
                        <div className="card-body p-4">
                            <p className="text-red-500 text-sm font-semibold">প্রধান খবর</p>
                            <h2 className="card-title text-base sm:text-lg group-hover:text-red-500 transition-colors">
                                {mainNews.title}
                            </h2>
                            <p className="text-[12px] text-[#525252] line-clamp-2">{mainNews.description}</p>
                            <div className="card-actions justify-end mt-1">
                                <p className="text-[#6B6B6B] text-[10px]">{date}</p>
                            </div>
                        </div>
                    </div>
                </Link>
            </RevealCard>

            {/* Headline list */}
            <div className="flex flex-col gap-0 lg:w-64">
                {latestNews.slice(1, 6).map((ln, i) => (
                    <RevealListItem key={i} index={i}>
                        <Link href={`Details/${ln.id}`} className="block group">
                            <div className="border-b border-gray-100 py-3 px-2 hover:bg-gray-50 transition-colors">
                                <p className="text-red-500 text-xs font-medium mb-1">প্রধান খবর</p>
                                <p className="text-sm leading-snug line-clamp-3 group-hover:text-red-600 transition-colors">
                                    {ln.title}
                                </p>
                            </div>
                        </Link>
                    </RevealListItem>
                ))}
            </div>
        </div>
    );
};

export default MainNews;
