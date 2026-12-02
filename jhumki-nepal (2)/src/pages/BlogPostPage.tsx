import { useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { AppRoute } from '../types/store';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blog';
import { getProductsBySlugs } from '../data/catalog';
import { formatNPR, routeToUrl } from '../utils/storeLogic';
import { usePageSEO } from '../utils/seo';
import { ResponsiveImage } from '../components/ResponsiveImage';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const post = getBlogPostBySlug(slug);

  const jsonLd = useMemo(() => {
    if (!post) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      author: {
        '@type': 'Person',
        name: post.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Jhumki Nepal',
      },
      image: `${window.location.origin}${post.coverImage}`,
    };
  }, [post]);

  usePageSEO({
    title: post
      ? `${post.title} — Jhumki Nepal Journal`
      : 'Story Not Found — Jhumki Nepal',
    description: post
      ? post.excerpt
      : 'Fashion tips, jewellery pairing guides, and outfit ideas from Jhumki Nepal.',
    path: `/blog/${slug}`,
    ogType: 'article',
    jsonLd,
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold text-[#261F1E]">
          Story not found
        </h1>
        <p className="mt-3 text-sm text-[#645855]">
          Explore our latest styling notes and jewellery pairing guides on the
          Jhumki Journal.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'blog', initialCategory: 'all' })}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#9E4455] px-6 text-sm font-medium text-white hover:bg-[#833544]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Blog
        </button>
      </div>
    );
  }

  const shopTheLookProducts = getProductsBySlugs(post.shopTheLookProductSlugs);
  const moreStories = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <a
        href="/blog"
        onClick={(e) =>
          handleLink(e, { page: 'blog', initialCategory: 'all' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#645855] transition-colors hover:text-[#9E4455]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All Journal Stories
      </a>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#645855]">
          <span className="font-medium text-[#9E4455]">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>By {post.author}</span>
        </div>

        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#261F1E] [text-wrap:balance] sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#645855] sm:text-lg">
          {post.excerpt}
        </p>
      </header>

      <div className="mt-8">
        <ResponsiveImage
          src={post.coverImage}
          alt={post.coverAlt}
          priority
          aspectClass="aspect-[16/10]"
          className="w-full rounded-2xl border border-[#E6DDD0]"
          sizes="(max-width: 1024px) 100vw, 896px"
          fallbackLabel={post.title}
        />
      </div>

      {/* Article body */}
      <div className="mx-auto mt-10 max-w-3xl space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-semibold text-[#261F1E] sm:text-3xl">
              {section.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#261F1E]/85">
              {section.body}
            </p>
            {section.tip && (
              <div className="mt-4 rounded-xl border border-[#E7BDC4] bg-[#F6E5E7]/50 p-5 text-sm leading-relaxed text-[#261F1E]">
                <span className="font-semibold text-[#9E4455]">
                  Stylist Note:{' '}
                </span>
                {section.tip}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Shop the Look Section */}
      {shopTheLookProducts.length > 0 && (
        <section
          aria-labelledby="shop-the-look-heading"
          className="mt-14 rounded-2xl border border-[#E6DDD0] bg-[#F2EBE0]/60 p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#9E4455]">
                Featured in this Guide
              </p>
              <h2
                id="shop-the-look-heading"
                className="mt-1 font-display text-3xl font-semibold text-[#261F1E]"
              >
                Shop the Look
              </h2>
            </div>
            <a
              href="/shop"
              onClick={(e) =>
                handleLink(e, { page: 'shop', initialCategory: 'all' })
              }
              className="text-xs font-medium text-[#261F1E] underline decoration-[#D99BA5] underline-offset-4 hover:text-[#9E4455]"
            >
              Browse full store
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {shopTheLookProducts.map((product) => {
              const productRoute: AppRoute = {
                page: 'product',
                slug: product.slug,
              };
              return (
                <div
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-white"
                >
                  <a
                    href={routeToUrl(productRoute)}
                    onClick={(e) => handleLink(e, productRoute)}
                    className="group block"
                  >
                    <ResponsiveImage
                      src={product.image}
                      alt={product.imageAlt}
                      aspectClass="aspect-[3/4]"
                      imgClassName="group-hover:scale-[1.03]"
                      fallbackLabel={product.name}
                    />
                  </a>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-lg font-medium leading-snug text-[#261F1E]">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold tabular-nums text-[#261F1E]">
                        {formatNPR(product.priceNpr)}
                      </p>
                    </div>
                    <a
                      href={routeToUrl(productRoute)}
                      onClick={(e) => handleLink(e, productRoute)}
                      className="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#9E4455] px-4 text-xs font-medium text-white transition-colors hover:bg-[#833544]"
                    >
                      Shop the Look
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* More Stories */}
      {moreStories.length > 0 && (
        <section
          aria-labelledby="more-stories-heading"
          className="mt-16 border-t border-[#E6DDD0] pt-10"
        >
          <h2
            id="more-stories-heading"
            className="font-display text-2xl font-semibold text-[#261F1E]"
          >
            Continue Reading
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {moreStories.map((story) => {
              const storyRoute: AppRoute = {
                page: 'blog-post',
                slug: story.slug,
              };
              return (
                <a
                  key={story.id}
                  href={routeToUrl(storyRoute)}
                  onClick={(e) => handleLink(e, storyRoute)}
                  className="group rounded-xl border border-[#E6DDD0] bg-white p-5 transition-colors hover:border-[#D99BA5]"
                >
                  <p className="text-xs font-medium text-[#9E4455]">
                    {story.category} · {story.readTime}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#261F1E] group-hover:text-[#9E4455]">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#645855]">
                    {story.excerpt}
                  </p>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
