import { useCallback, useEffect, useState } from 'react';
import type {
  AppRoute,
  CartItem,
  CategorySlug,
  OrderRecord,
  Product,
} from './types/store';
import {
  addItemToCart,
  calculateCartTotals,
  parseRoute,
  removeCartItem,
  routeToUrl,
  updateCartItemQuantity,
} from './utils/storeLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'jhumki_nepal_cart_v1';
const LAST_ORDER_STORAGE_KEY = 'jhumki_nepal_last_order_v1';

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadLastOrder(): OrderRecord | null {
  try {
    const raw = window.localStorage.getItem(LAST_ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OrderRecord;
  } catch {
    return null;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname, window.location.search)
  );
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(loadLastOrder);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  // Listen to browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextUrl = routeToUrl(nextRoute);
    if (
      window.location.pathname + window.location.search !== nextUrl
    ) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const syncShopUrl = useCallback(
    (category: CategorySlug | 'all', query: string) => {
      const nextUrl = routeToUrl({
        page: 'shop',
        initialCategory: category,
        initialQuery: query,
      });
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.replaceState({}, '', nextUrl);
      }
    },
    []
  );

  const handleAddToCart = useCallback(
    (product: Product, size: string, colorName: string, quantity: number) => {
      setCart((prev) =>
        addItemToCart(prev, product, size, colorName, quantity)
      );
      setCartDrawerOpen(true);
    },
    []
  );

  const handleUpdateQuantity = useCallback((key: string, quantity: number) => {
    setCart((prev) => updateCartItemQuantity(prev, key, quantity));
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => removeCartItem(prev, key));
  }, []);

  const handlePlaceOrder = useCallback((order: OrderRecord) => {
    setLastOrder(order);
    setCart([]);
    try {
      window.localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const { itemCount } = calculateCartTotals(cart);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#261F1E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#9E4455] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Header
        currentRoute={route}
        cartCount={itemCount}
        onNavigate={navigate}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}

        {route.page === 'shop' && (
          <ShopPage
            initialCategory={route.initialCategory}
            initialQuery={route.initialQuery}
            onNavigate={navigate}
            onSyncUrl={syncShopUrl}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'blog' && (
          <BlogPage
            initialCategory={route.initialCategory}
            onNavigate={navigate}
          />
        )}

        {route.page === 'blog-post' && (
          <BlogPostPage slug={route.slug} onNavigate={navigate} />
        )}

        {route.page === 'checkout' && (
          <CheckoutPage
            items={cart}
            lastOrder={lastOrder}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={navigate}
          />
        )}

        {route.page === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        isOpen={cartDrawerOpen}
        items={cart}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onNavigate={navigate}
      />

      <WhatsAppButton />
    </div>
  );
}
