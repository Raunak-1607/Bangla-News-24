import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ParallaxImage,
  RevealSection,
} from '@/app/Components/MotionPrimitives';

interface BodyBlock {
  type: string;
  text?: string;
  url?: string;
  width?: number;
  height?: number;
  caption?: string;
  altText?: string;
}

interface Article {
  id: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  firstPublished?: string;
  lastPublished?: string;
  byline?: { name: string; role: string }[];
  body?: BodyBlock[];
  link?: string;
}

const DetailsPage = async ({ params }: { params: Promise<{ ID: string }> }) => {
  const { ID } = await params;
  const res = await fetch(`https://news-api-v2.vercel.app/api/article/${ID}`, {
    next: { revalidate: 300 },
  });
  const data = await res.json();

  // API returned an error (e.g. live page, not found, unsupported content)
  if (!data.success) {
    return (
      <div className="max-w-[840px] mx-auto px-4 pt-16 pb-16 text-center">
        <p className="text-2xl font-bold text-gray-700 mb-4">এই খবরটি এখানে দেখা যাচ্ছে না</p>
        <p className="text-gray-500 mb-6">{data.error?.message ?? 'অজানা ত্রুটি'}</p>
        <Link
          href="/"
          className="inline-block bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
        >
          ← হোমে ফিরে যান
        </Link>
      </div>
    );
  }

  const news: Article = data.data;

  const publishedDate = news.firstPublished
    ? new Date(news.firstPublished).toLocaleString('bn-BD', {
        dateStyle: 'long',
        timeStyle: 'short',
      })
    : null;

  // Extract only text-type body blocks
  const textBlocks = news.body?.filter((b) => b.type === 'text') ?? [];
  const heroImage = news.body?.find((b) => b.type === 'image');

  return (
    <article className="max-w-[840px] mx-auto px-4 pt-8 pb-16">
      <RevealSection>
        {/* Category & Byline */}
        <div className="mb-3">
          <span className="text-red-500 font-semibold text-sm uppercase tracking-wide">
            বিস্তারিত
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold leading-snug mb-4">{news.title}</h1>

        {/* Byline */}
        {news.byline && news.byline.length > 0 && (
          <div className="text-sm text-gray-500 mb-2">
            {news.byline.map((b, i) => (
              <span key={i}>
                <strong>{b.name}</strong>
                {b.role ? `, ${b.role}` : ''}
                {i < news.byline!.length - 1 ? ' | ' : ''}
              </span>
            ))}
          </div>
        )}

        {/* Date */}
        {publishedDate && (
          <p className="text-xs text-gray-400 mb-6">{publishedDate}</p>
        )}
      </RevealSection>

      {/* Hero Image with subtle parallax */}
      {heroImage?.url && (
        <figure className="mb-6">
          <ParallaxImage offset={16} className="rounded">
            <Image
              src={heroImage.url}
              alt={heroImage.altText ?? news.title}
              width={heroImage.width ?? 840}
              height={heroImage.height ?? 473}
              className="w-full rounded object-cover"
            />
          </ParallaxImage>
          {heroImage.caption && (
            <figcaption className="text-xs text-gray-500 mt-1 text-center">
              {heroImage.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Body text */}
      <RevealSection delay={0.1}>
        <div className="space-y-4 text-[18px] leading-[1.8] text-[#2a2a2a]">
          {textBlocks.length > 0 ? (
            textBlocks.map((block, i) => (
              <p key={i}>{block.text}</p>
            ))
          ) : (
            <p className="text-gray-500">এই নিবন্ধের বিষয়বস্তু পাওয়া যায়নি।</p>
          )}
        </div>
      </RevealSection>

      {/* Back link */}
      <div className="mt-10">
        <Link href="/" className="text-red-600 hover:underline font-medium">
          ← হোমে ফিরে যান
        </Link>
      </div>
    </article>
  );
};

export default DetailsPage;