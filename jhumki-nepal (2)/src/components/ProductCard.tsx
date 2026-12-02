import type { AppRoute, Product } from '../types/store';
import { CATEGORY_LABELS } from '../data/catalog';
import { formatNPR, routeToUrl } from '../utils/storeLogic';
import { ResponsiveImage } from './ResponsiveImage';

interface ProductCardProps {
  product: Product;
  onNavigate: (route: AppRoute) => void;
  priority?: boolean;
}

export function ProductCard({
  product,
  onNavigate,
  priority = false,
}: ProductCardProps) {
  const targetRoute: AppRoute = { page: 'product', slug: product.slug };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(targetRoute);
  };

  return (
    <article className="group flex flex-col">
      <a
        href={routeToUrl(targetRoute)}
        onClick={handleClick}
        className="flex flex-1 flex-col rounded-xl transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 focus-visible:outline-2"
      >
        <ResponsiveImage
          src={product.image}
          alt={product.imageAlt}
          priority={priority}
          aspectClass="aspect-[3/4]"
          className="w-full rounded-xl border border-[#E6DDD0]/80"
          imgClassName="group-hover:scale-[1.03]"
          fallbackLabel={product.name}
        />

        <div className="mt-3.5 flex flex-1 flex-col justify-between px-0.5">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#645855]">
              <span>{CATEGORY_LABELS[product.category]}</span>
              {product.isNewArrival && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#9E4455] font-medium">New</span>
                </>
              )}
            </div>

            <h3 className="mt-1 font-display text-xl font-medium leading-snug text-[#261F1E] transition-colors group-hover:text-[#9E4455]">
              {product.name}
            </h3>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <p className="text-sm font-semibold tabular-nums text-[#261F1E]">
              {formatNPR(product.priceNpr)}
            </p>

            {product.colors.length > 0 && (
              <div
                className="flex items-center gap-1.5"
                aria-label={`Available in ${product.colors.length} ${
                  product.colors.length === 1 ? 'colour' : 'colours'
                }`}
              >
                {product.colors.slice(0, 3).map((color) => (
                  <span
                    key={color.name}
                    title={color.name}
                    style={{ backgroundColor: color.hex }}
                    className="h-3 w-3 rounded-full border border-[#261F1E]/20"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </a>
    </article>
  );
}
