import { ArrowRight } from 'lucide-react';
import type { AppRoute } from '../types/store';
import { BLOG_POSTS } from '../data/blog';
import { CATEGORIES, PRODUCTS, STORE_IMAGES } from '../data/catalog';
import { routeToUrl } from '../utils/storeLogic';
import { usePageSEO } from '../utils/seo';
import { ProductCard } from '../components/ProductCard';
import { ResponsiveImage } from '../components/ResponsiveImage';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  usePageSEO({
    title: "Jhumki Nepal — Women's Clothing, Jewellery, Bags & Accessories",
    description:
      "Shop curated Nepali women's clothing, antique gold jhumkas, embroidered potli bags, artisanal juttis, and pashmina accessories at Jhumki Nepal. Prices in NPR with delivery across Nepal.",
    path: '/',
    ogType: 'website',
  });

  const newArrivals = PRODUCTS.filter((product) => product.isNewArrival).slice(0, 4);
  const latestPosts = BLOG_POSTS.slice(0, 3);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div>
      {/* 1. Featured Collection Banner */}
      <section aria-label="Featured collection" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#F2EBE0] lg:grid-cols-12 lg:items-stretch">
          <div className="relative order-1 lg:order-2 lg:col-span-7">
            <ResponsiveImage
              src={STORE_IMAGES.hero}
              alt="Nepali woman wearing an ivory and dusty rose hand-embroidered Chanderi silk kurta with antique gold jhumkas in a sunlit Kathmandu courtyard"
              priority
              aspectClass="aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full"
              className="w-full lg:min-h-[520px]"
              objectPosition="50% 25%"
              sizes="(max-width: 1024px) 100vw, 60vw"
              fallbackLabel="Kathmandu Festive Edit"
            />
          </div>

          <div className="order-2 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:order-1 lg:col-span-5 lg:px-12 lg:py-16">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9E4455]">
              Featured Collection · Kathmandu Atelier
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-[#261F1E] [text-wrap:balance] sm:text-5xl">
              Heirloom grace for modern Nepali wardrobes
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#645855]">
              Hand-embroidered Chanderi silks, antique gold kundan jhumkas,
              zardozi potlis, and cushioned suede juttis crafted in small
              batches for celebrations across Nepal.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/shop"
                onClick={(e) =>
                  handleLink(e, { page: 'shop', initialCategory: 'all' })
                }
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#9E4455] px-7 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#833544]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/blog"
                onClick={(e) =>
                  handleLink(e, { page: 'blog', initialCategory: 'all' })
                }
                className="inline-flex h-12 items-center px-2 text-sm font-medium text-[#261F1E] underline decoration-[#D99BA5] underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-[#9E4455]"
              >
                Read Style Journal
              </a>
            </div>

            <div className="mt-8 border-t border-[#E6DDD0] pt-5 text-xs text-[#645855]">
              <span>All prices in NPR</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Free Kathmandu Valley delivery over NPR 5,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section
        aria-labelledby="shop-by-category-heading"
        className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#9E4455]">
              Curated Departments
            </p>
            <h2
              id="shop-by-category-heading"
              className="mt-1.5 font-display text-3xl font-semibold text-[#261F1E] sm:text-4xl"
            >
              Shop by Category
            </h2>
          </div>
          <a
            href="/shop"
            onClick={(e) =>
              handleLink(e, { page: 'shop', initialCategory: 'all' })
            }
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#261F1E] transition-colors hover:text-[#9E4455]"
          >
            Browse full collection
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
          {CATEGORIES.map((category, index) => {
            const route: AppRoute = {
              page: 'shop',
              initialCategory: category.slug,
            };
            const spanLastOnMobile =
              index === CATEGORIES.length - 1 ? 'col-span-2 lg:col-span-1' : '';

            return (
              <a
                key={category.slug}
                href={routeToUrl(route)}
                onClick={(e) => handleLink(e, route)}
                className={`group relative overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#F2EBE0] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${spanLastOnMobile}`}
              >
                <ResponsiveImage
                  src={category.image}
                  alt={category.imageAlt}
                  aspectClass={
                    index === CATEGORIES.length - 1
                      ? 'aspect-[16/9] lg:aspect-[3/4]'
                      : 'aspect-[3/4]'
                  }
                  imgClassName="group-hover:scale-[1.04]"
                  fallbackLabel={category.name}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#261F1E]/80 via-[#261F1E]/35 to-transparent p-4 pt-12 text-white">
                  <h3 className="font-display text-2xl font-medium leading-tight">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/85">
                    {category.tagline}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section
        aria-labelledby="new-arrivals-heading"
        className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#9E4455]">
              Fresh from the Atelier
            </p>
            <h2
              id="new-arrivals-heading"
              className="mt-1.5 font-display text-3xl font-semibold text-[#261F1E] sm:text-4xl"
            >
              New Arrivals
            </h2>
          </div>
          <a
            href="/shop"
            onClick={(e) =>
              handleLink(e, { page: 'shop', initialCategory: 'all' })
            }
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#261F1E] transition-colors hover:text-[#9E4455]"
          >
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* 4. Latest Blog Posts Preview */}
      <section
        aria-labelledby="latest-journal-heading"
        className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8"
      >
        <div className="border-t border-[#E6DDD0] pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#9E4455]">
                The Jhumki Journal
              </p>
              <h2
                id="latest-journal-heading"
                className="mt-1.5 font-display text-3xl font-semibold text-[#261F1E] sm:text-4xl"
              >
                Styling Guides &amp; Outfit Ideas
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) =>
                handleLink(e, { page: 'blog', initialCategory: 'all' })
              }
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#261F1E] transition-colors hover:text-[#9E4455]"
            >
              Read all stories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {latestPosts.map((post) => {
              const postRoute: AppRoute = { page: 'blog-post', slug: post.slug };
              return (
                <article key={post.id} className="group flex flex-col">
                  <a
                    href={routeToUrl(postRoute)}
                    onClick={(e) => handleLink(e, postRoute)}
                    className="flex flex-1 flex-col"
                  >
                    <ResponsiveImage
                      src={post.coverImage}
                      alt={post.coverAlt}
                      aspectClass="aspect-[4/3]"
                      className="w-full rounded-xl border border-[#E6DDD0]"
                      imgClassName="group-hover:scale-[1.03]"
                      fallbackLabel={post.title}
                    />
                    <div className="mt-4 flex items-center gap-2 text-xs text-[#645855]">
                      <span className="font-medium text-[#9E4455]">
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[#261F1E] transition-colors group-hover:text-[#9E4455]">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#645855]">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#261F1E] underline decoration-[#D99BA5] underline-offset-4 group-hover:text-[#9E4455]">
                      Read guide &amp; Shop the Look
                    </span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
