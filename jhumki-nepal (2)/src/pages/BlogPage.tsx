import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { AppRoute, BlogCategory } from '../types/store';
import { BLOG_POSTS } from '../data/blog';
import { getProductsBySlugs } from '../data/catalog';
import { routeToUrl } from '../utils/storeLogic';
import { usePageSEO } from '../utils/seo';
import { ResponsiveImage } from '../components/ResponsiveImage';

interface BlogPageProps {
  initialCategory?: BlogCategory | 'all';
  onNavigate: (route: AppRoute) => void;
}

const TOPICS: Array<BlogCategory | 'all'> = [
  'all',
  'Fashion Tips',
  'Jewellery Pairing',
  'Outfit Ideas',
];

export function BlogPage({
  initialCategory = 'all',
  onNavigate,
}: BlogPageProps) {
  const [selectedTopic, setSelectedTopic] = useState<BlogCategory | 'all'>(
    initialCategory
  );

  useEffect(() => {
    setSelectedTopic(initialCategory);
  }, [initialCategory]);

  usePageSEO({
    title: 'Style Journal: Fashion Tips, Jewellery Pairing & Outfit Ideas — Jhumki Nepal',
    description:
      'Read Nepali fashion tips, antique gold jewellery pairing guides, pashmina care advice, and festive outfit ideas with Shop the Look links from Jhumki Nepal.',
    path:
      selectedTopic === 'all'
        ? '/blog'
        : `/blog?topic=${encodeURIComponent(selectedTopic)}`,
    ogType: 'website',
  });

  const filteredPosts =
    selectedTopic === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedTopic);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E6DDD0] pb-8">
        <p className="text-xs font-medium tracking-[0.12em] text-[#9E4455]">
          The Jhumki Journal
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#261F1E] sm:text-5xl">
          Fashion Tips, Jewellery Pairing &amp; Outfit Ideas
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#645855] sm:text-base">
          Notes from our Kathmandu stylists on pairing heirloom jhumkas with
          festive silks, caring for handwoven pashmina, and dressing gracefully
          for every season in Nepal.
        </p>

        {/* Topic filter tabs */}
        <div
          role="tablist"
          aria-label="Filter journal by topic"
          className="mt-7 flex flex-wrap gap-2"
        >
          {TOPICS.map((topic) => {
            const isActive = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTopic(topic)}
                className={`h-10 rounded-full px-5 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#261F1E] text-[#FAF6F0]'
                    : 'border border-[#E6DDD0] bg-white text-[#261F1E] hover:border-[#9E4455]'
                }`}
              >
                {topic === 'all' ? 'All Stories' : topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
        {filteredPosts.map((post, idx) => {
          const postRoute: AppRoute = { page: 'blog-post', slug: post.slug };
          const linkedProducts = getProductsBySlugs(post.shopTheLookProductSlugs);
          const firstProduct = linkedProducts[0];

          return (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white"
            >
              <a
                href={routeToUrl(postRoute)}
                onClick={(e) => handleLink(e, postRoute)}
                className="group block"
              >
                <ResponsiveImage
                  src={post.coverImage}
                  alt={post.coverAlt}
                  priority={idx === 0}
                  aspectClass="aspect-[16/10]"
                  imgClassName="group-hover:scale-[1.03]"
                  fallbackLabel={post.title}
                />
              </a>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#645855]">
                    <span className="font-medium text-[#9E4455]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="mt-2.5 font-display text-3xl font-semibold leading-snug text-[#261F1E]">
                    <a
                      href={routeToUrl(postRoute)}
                      onClick={(e) => handleLink(e, postRoute)}
                      className="transition-colors hover:text-[#9E4455]"
                    >
                      {post.title}
                    </a>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#645855]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DDD0] pt-5">
                  <a
                    href={routeToUrl(postRoute)}
                    onClick={(e) => handleLink(e, postRoute)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#261F1E] transition-colors hover:text-[#9E4455]"
                  >
                    Read Full Guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {firstProduct && (
                    <a
                      href={routeToUrl({
                        page: 'product',
                        slug: firstProduct.slug,
                      })}
                      onClick={(e) =>
                        handleLink(e, {
                          page: 'product',
                          slug: firstProduct.slug,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E4455] underline decoration-[#E7BDC4] underline-offset-4 hover:text-[#833544]"
                    >
                      Shop the Look ({linkedProducts.length} pieces)
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
