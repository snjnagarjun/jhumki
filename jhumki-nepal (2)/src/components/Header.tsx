import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { AppRoute } from '../types/store';
import { routeToUrl } from '../utils/storeLogic';

interface HeaderProps {
  currentRoute: AppRoute;
  cartCount: number;
  onNavigate: (route: AppRoute) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: Array<{ label: string; route: AppRoute; matchPages: AppRoute['page'][] }> = [
  { label: 'Home', route: { page: 'home' }, matchPages: ['home'] },
  { label: 'Shop', route: { page: 'shop', initialCategory: 'all' }, matchPages: ['shop', 'product'] },
  { label: 'Blog', route: { page: 'blog', initialCategory: 'all' }, matchPages: ['blog', 'blog-post'] },
  { label: 'Contact', route: { page: 'contact' }, matchPages: ['contact'] },
];

export function Header({
  currentRoute,
  cartCount,
  onNavigate,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FAF6F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, { page: 'home' })}
          className="font-display text-2xl font-semibold tracking-tight text-[#261F1E] whitespace-nowrap shrink-0 hover:text-[#9E4455] transition-colors"
        >
          Jhumki Nepal
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#645855]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchPages.includes(currentRoute.page);
            return (
              <a
                key={item.label}
                href={routeToUrl(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#261F1E] ${
                  isActive
                    ? 'text-[#261F1E] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#9E4455]'
                    : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Shopping Bag) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#261F1E] px-4 text-xs font-medium text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#9E4455]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#261F1E] hover:bg-[#F2EBE0] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E6DDD0] bg-[#FAF6F0] px-4 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchPages.includes(currentRoute.page);
              return (
                <li key={item.label}>
                  <a
                    href={routeToUrl(item.route)}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F6E5E7] text-[#9E4455]'
                        : 'text-[#261F1E] hover:bg-[#F2EBE0]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
