import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import type { AppRoute, Product } from '../types/store';
import {
  CATEGORY_LABELS,
  PRODUCTS,
  WHATSAPP_NUMBER,
  getProductBySlug,
} from '../data/catalog';
import {
  buildWhatsAppUrl,
  formatNPR,
  routeToUrl,
} from '../utils/storeLogic';
import { usePageSEO } from '../utils/seo';
import { ProductCard } from '../components/ProductCard';
import { ResponsiveImage } from '../components/ResponsiveImage';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
  onAddToCart: (
    product: Product,
    size: string,
    colorName: string,
    quantity: number
  ) => void;
}

export function ProductDetailPage({
  slug,
  onNavigate,
  onAddToCart,
}: ProductDetailPageProps) {
  const product = getProductBySlug(slug);

  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0]?.name ?? ''
  );
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedColor(product.colors[0]?.name ?? '');
    setSelectedSize(product.sizes[0] ?? '');
    setQuantity(1);
    setActiveGalleryIndex(0);
    setAddedFeedback(false);
  }, [product]);

  const jsonLd = useMemo(() => {
    if (!product) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: `${window.location.origin}${product.image}`,
      brand: {
        '@type': 'Brand',
        name: 'Jhumki Nepal',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'NPR',
        price: product.priceNpr,
        availability: product.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      },
    };
  }, [product]);

  usePageSEO({
    title: product
      ? `${product.name} (${formatNPR(product.priceNpr)}) — Jhumki Nepal`
      : 'Product Not Found — Jhumki Nepal',
    description: product
      ? `${product.shortDescription} Available in ${product.sizes.join(', ')} at Jhumki Nepal.`
      : 'Explore handcrafted Nepali women’s clothing, jewellery, bags, footwear, and accessories.',
    path: `/product/${slug}`,
    ogType: 'product',
    jsonLd,
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold text-[#261F1E]">
          We couldn’t find that piece
        </h1>
        <p className="mt-3 text-sm text-[#645855]">
          It may have moved or sold out from our seasonal collection.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', initialCategory: 'all' })}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#9E4455] px-6 text-sm font-medium text-white hover:bg-[#833544]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Shop
        </button>
      </div>
    );
  }

  const galleryViews =
    product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, alt: product.imageAlt, label: 'Studio View' }];
  const currentView = galleryViews[activeGalleryIndex] ?? galleryViews[0];

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.category !== product.category ? 1 : 0;
      const bMatch = b.category !== product.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 4);

  const whatsappProductUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    `Namaste Jhumki Nepal! I have a question about "${product.name}" (${formatNPR(
      product.priceNpr
    )}, Size: ${selectedSize}, Colour: ${selectedColor}).`
  );

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#645855]">
        <a
          href="/"
          onClick={(e) => handleLink(e, { page: 'home' })}
          className="hover:text-[#9E4455]"
        >
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <a
          href="/shop"
          onClick={(e) =>
            handleLink(e, { page: 'shop', initialCategory: 'all' })
          }
          className="hover:text-[#9E4455]"
        >
          Shop
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <a
          href={routeToUrl({ page: 'shop', initialCategory: product.category })}
          onClick={(e) =>
            handleLink(e, { page: 'shop', initialCategory: product.category })
          }
          className="hover:text-[#9E4455]"
        >
          {CATEGORY_LABELS[product.category]}
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-[#261F1E] font-medium" aria-current="page">
          {product.name}
        </span>
      </nav>

      {/* Contiguous Purchase Module */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Sticky Gallery */}
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <ResponsiveImage
            src={currentView.src}
            alt={currentView.alt}
            priority
            aspectClass="aspect-[3/4]"
            objectPosition={currentView.objectPosition ?? 'center center'}
            imgClassName={currentView.scaleClass ?? ''}
            className="w-full rounded-2xl border border-[#E6DDD0]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            fallbackLabel={product.name}
          />

          {galleryViews.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {galleryViews.map((view, idx) => {
                const isActive = idx === activeGalleryIndex;
                return (
                  <button
                    key={view.label}
                    type="button"
                    onClick={() => setActiveGalleryIndex(idx)}
                    aria-label={`View photo: ${view.label}`}
                    aria-pressed={isActive}
                    className={`group relative w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                      isActive
                        ? 'border-[#9E4455]'
                        : 'border-[#E6DDD0] hover:border-[#D99BA5]'
                    }`}
                  >
                    <ResponsiveImage
                      src={view.src}
                      alt={view.alt}
                      aspectClass="aspect-[3/4]"
                      objectPosition={view.objectPosition ?? 'center center'}
                      imgClassName={view.scaleClass ?? ''}
                      fallbackLabel={view.label}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Info & Option Selectors */}
        <div className="lg:col-span-6 lg:pl-4">
          <div className="flex items-center gap-2 text-xs text-[#645855]">
            <span className="font-medium text-[#9E4455]">
              {CATEGORY_LABELS[product.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.inStock ? 'In stock · Dispatches from Kathmandu' : 'Out of stock'}</span>
          </div>

          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-[#261F1E] sm:text-5xl">
            {product.name}
          </h1>

          <p className="mt-4 text-2xl font-semibold tabular-nums text-[#261F1E]">
            {formatNPR(product.priceNpr)}
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#645855]">
            {product.description}
          </p>

          {/* Colour Selector */}
          <div className="mt-7 border-t border-[#E6DDD0] pt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#261F1E]">
                Colour: <span className="font-normal text-[#645855]">{selectedColor}</span>
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Select colour">
              {product.colors.map((color) => {
                const isSelected = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedColor(color.name)}
                    className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-full border px-4 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#9E4455] bg-[#F6E5E7] text-[#261F1E]'
                        : 'border-[#E6DDD0] bg-white text-[#261F1E] hover:border-[#D99BA5]'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: color.hex }}
                      className="h-4 w-4 rounded-full border border-[#261F1E]/20"
                      aria-hidden="true"
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#261F1E]">
                Size: <span className="font-normal text-[#645855]">{selectedSize}</span>
              </span>
              {(product.category === 'clothing' ||
                product.category === 'footwear') && (
                <details className="text-right">
                  <summary className="cursor-pointer list-none text-xs font-medium text-[#9E4455] underline decoration-[#E7BDC4] underline-offset-4 hover:text-[#833544]">
                    Size Guide
                  </summary>
                  <div className="mt-2 rounded-xl border border-[#E6DDD0] bg-white p-3 text-left text-xs text-[#645855]">
                    {product.category === 'clothing' ? (
                      <p className="tabular-nums">
                        XS (Bust 32&quot;) · S (34&quot;) · M (36&quot;) · L (38&quot;) · XL (40&quot;). Relaxed kurta cut with 1.5&quot; inner margin.
                      </p>
                    ) : (
                      <p className="tabular-nums">
                        EU 36 (23 cm) · EU 37 (23.6 cm) · EU 38 (24.3 cm) · EU 39 (25 cm) · EU 40 (25.6 cm) · EU 41 (26.3 cm).
                      </p>
                    )}
                  </div>
                </details>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-[44px] min-w-[3.25rem] rounded-lg border px-4 text-sm font-medium transition-colors ${
                      isSelected
                        ? 'border-[#261F1E] bg-[#261F1E] text-[#FAF6F0]'
                        : 'border-[#E6DDD0] bg-white text-[#261F1E] hover:border-[#9E4455]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex h-12 items-center self-start rounded-full border border-[#E6DDD0] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-12 w-12 items-center justify-center rounded-l-full text-[#261F1E] transition-colors hover:bg-[#F2EBE0]"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                aria-label={`Selected quantity ${quantity}`}
                className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums text-[#261F1E]"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="inline-flex h-12 w-12 items-center justify-center rounded-r-full text-[#261F1E] transition-colors hover:bg-[#F2EBE0]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#9E4455] px-8 text-sm font-medium text-white transition-colors hover:bg-[#833544] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Add to Cart · {formatNPR(product.priceNpr * quantity)}
                </>
              )}
            </button>
          </div>

          {/* Quick WhatsApp inquiry link */}
          <div className="mt-4">
            <a
              href={whatsappProductUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#E6DDD0] bg-white px-5 text-xs font-medium text-[#261F1E] transition-colors hover:border-[#1E6E46] hover:text-[#1E6E46]"
            >
              <MessageCircle className="h-4 w-4 text-[#1E6E46]" aria-hidden="true" />
              Ask our stylist about this piece on WhatsApp
            </a>
          </div>

          {/* Materials, Care & Delivery */}
          <div className="mt-8 space-y-6 border-t border-[#E6DDD0] pt-7">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#261F1E]">
                Craftsmanship &amp; Care
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#645855]">
                {product.materialsAndCare.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9E4455]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E6DDD0] pt-6">
              <h2 className="font-display text-xl font-semibold text-[#261F1E]">
                Delivery Across Nepal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#645855]">
                Same-day or next-day delivery inside Kathmandu, Lalitpur, and
                Bhaktapur (Free over NPR 5,000, otherwise NPR 150). Reliable
                2–4 day courier to Pokhara, Chitwan, Biratnagar, Butwal, and
                major hubs across Nepal (NPR 250). Cash on Delivery, eSewa, and
                Khalti accepted.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Complete the Look */}
      <section
        aria-labelledby="complete-look-heading"
        className="mt-20 border-t border-[#E6DDD0] pt-14"
      >
        <h2
          id="complete-look-heading"
          className="font-display text-3xl font-semibold text-[#261F1E]"
        >
          Complete the Look
        </h2>
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {relatedProducts.map((related) => (
            <ProductCard
              key={related.id}
              product={related}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
