import type {
  AppRoute,
  BlogCategory,
  CartItem,
  CategorySlug,
  CheckoutFormValues,
  ContactFormValues,
  DeliveryZone,
  FilterState,
  Product,
} from '../types/store';
import {
  FREE_DELIVERY_THRESHOLD_NPR,
  KATHMANDU_DELIVERY_FEE_NPR,
  OUTSIDE_VALLEY_DELIVERY_FEE_NPR,
} from '../data/catalog';

const VALID_CATEGORIES: ReadonlySet<string> = new Set([
  'clothing',
  'jewellery',
  'bags',
  'footwear',
  'accessories',
]);

const VALID_BLOG_CATEGORIES: ReadonlySet<string> = new Set([
  'Fashion Tips',
  'Jewellery Pairing',
  'Outfit Ideas',
]);

/**
 * Format an integer NPR amount cleanly, e.g. 4850 -> "NPR 4,850"
 */
export function formatNPR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `NPR ${safe.toLocaleString('en-US')}`;
}

/**
 * Filter and sort products by search query, category, NPR price range, and sort order.
 */
export function filterAndSortProducts(
  products: readonly Product[],
  filters: FilterState
): Product[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    if (filters.minPrice !== null && product.priceNpr < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && product.priceNpr > filters.maxPrice) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        product.name,
        product.category,
        product.shortDescription,
        product.description,
        ...product.tags,
        ...product.colors.map((c) => c.name),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  if (filters.sort === 'price-asc') {
    sorted.sort((a, b) => a.priceNpr - b.priceNpr || a.name.localeCompare(b.name));
  } else if (filters.sort === 'price-desc') {
    sorted.sort((a, b) => b.priceNpr - a.priceNpr || a.name.localeCompare(b.name));
  } else {
    // Newest first
    sorted.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() ||
        a.name.localeCompare(b.name)
    );
  }

  return sorted;
}

export function buildCartItemKey(productId: string, size: string, color: string): string {
  return `${productId}::${size}::${color}`;
}

export function addItemToCart(
  cart: readonly CartItem[],
  product: Product,
  size: string,
  colorName: string,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
  const key = buildCartItemKey(product.id, size, colorName);
  const matchedColor =
    product.colors.find((c) => c.name === colorName) ?? product.colors[0];

  const existingIndex = cart.findIndex((item) => item.key === key);
  if (existingIndex >= 0) {
    return cart.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: Math.min(20, item.quantity + safeQty) }
        : item
    );
  }

  return [
    ...cart,
    {
      key,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category,
      priceNpr: product.priceNpr,
      image: product.image,
      imageAlt: product.imageAlt,
      size,
      color: matchedColor ? matchedColor.name : colorName,
      colorHex: matchedColor ? matchedColor.hex : '#E7BDC4',
      quantity: safeQty,
    },
  ];
}

export function updateCartItemQuantity(
  cart: readonly CartItem[],
  key: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return cart.filter((item) => item.key !== key);
  }
  const clamped = Math.min(20, Math.floor(nextQuantity));
  return cart.map((item) =>
    item.key === key ? { ...item, quantity: clamped } : item
  );
}

export function removeCartItem(cart: readonly CartItem[], key: string): CartItem[] {
  return cart.filter((item) => item.key !== key);
}

export function calculateCartTotals(
  cart: readonly CartItem[],
  deliveryZone: DeliveryZone = 'kathmandu-valley'
): {
  itemCount: number;
  subtotalNpr: number;
  deliveryFeeNpr: number;
  totalNpr: number;
  amountToFreeDeliveryNpr: number;
  qualifiesForFreeDelivery: boolean;
} {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalNpr = cart.reduce(
    (sum, item) => sum + item.priceNpr * item.quantity,
    0
  );

  if (subtotalNpr === 0) {
    return {
      itemCount: 0,
      subtotalNpr: 0,
      deliveryFeeNpr: 0,
      totalNpr: 0,
      amountToFreeDeliveryNpr: FREE_DELIVERY_THRESHOLD_NPR,
      qualifiesForFreeDelivery: false,
    };
  }

  const qualifiesForFreeDelivery =
    deliveryZone === 'kathmandu-valley' &&
    subtotalNpr >= FREE_DELIVERY_THRESHOLD_NPR;

  const deliveryFeeNpr = qualifiesForFreeDelivery
    ? 0
    : deliveryZone === 'kathmandu-valley'
      ? KATHMANDU_DELIVERY_FEE_NPR
      : OUTSIDE_VALLEY_DELIVERY_FEE_NPR;

  const amountToFreeDeliveryNpr = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_NPR - subtotalNpr
  );

  return {
    itemCount,
    subtotalNpr,
    deliveryFeeNpr,
    totalNpr: subtotalNpr + deliveryFeeNpr,
    amountToFreeDeliveryNpr,
    qualifiesForFreeDelivery,
  };
}

export function validateCheckoutForm(
  values: CheckoutFormValues
): Partial<Record<keyof CheckoutFormValues, string>> {
  const errors: Partial<Record<keyof CheckoutFormValues, string>> = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const cleanedPhone = values.phone.replace(/[\s\-()]/g, '');
  if (!/^(\+?977)?9[6-9]\d{8}$/.test(cleanedPhone) && !/^\+?\d{8,15}$/.test(cleanedPhone)) {
    errors.phone = 'Enter a valid Nepali mobile or phone number (e.g., 98XXXXXXXX).';
  }

  if (
    values.email.trim().length > 0 &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.city.trim().length < 2) {
    errors.city = 'Please enter your city or area (e.g., Lalitpur, Pokhara).';
  }

  if (values.address.trim().length < 5) {
    errors.address = 'Please enter your street address or nearest landmark.';
  }

  return errors;
}

export function validateContactForm(
  values: ContactFormValues
): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please share a few details (at least 10 characters).';
  }

  return errors;
}

export function generateOrderNumber(timestamp = Date.now()): string {
  const suffix = String(timestamp).slice(-4);
  return `JN-${suffix}`;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Parse clean, readable URLs into structured AppRoute state.
 */
export function parseRoute(pathname: string, search = ''): AppRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/' || cleanPath === '') {
    return { page: 'home' };
  }

  if (cleanPath === '/shop') {
    const rawCat = params.get('category') ?? 'all';
    const initialCategory: CategorySlug | 'all' = VALID_CATEGORIES.has(rawCat)
      ? (rawCat as CategorySlug)
      : 'all';
    const initialQuery = params.get('q') ?? '';
    return { page: 'shop', initialCategory, initialQuery };
  }

  if (cleanPath.startsWith('/product/')) {
    const slug = decodeURIComponent(cleanPath.slice('/product/'.length));
    if (slug) {
      return { page: 'product', slug };
    }
  }

  if (cleanPath === '/blog') {
    const rawCat = params.get('topic') ?? 'all';
    const initialCategory: BlogCategory | 'all' = VALID_BLOG_CATEGORIES.has(rawCat)
      ? (rawCat as BlogCategory)
      : 'all';
    return { page: 'blog', initialCategory };
  }

  if (cleanPath.startsWith('/blog/')) {
    const slug = decodeURIComponent(cleanPath.slice('/blog/'.length));
    if (slug) {
      return { page: 'blog-post', slug };
    }
  }

  if (cleanPath === '/checkout') {
    return { page: 'checkout' };
  }

  if (cleanPath === '/contact') {
    return { page: 'contact' };
  }

  return { page: 'home' };
}

export function routeToUrl(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'shop': {
      const params = new URLSearchParams();
      if (route.initialCategory && route.initialCategory !== 'all') {
        params.set('category', route.initialCategory);
      }
      if (route.initialQuery && route.initialQuery.trim()) {
        params.set('q', route.initialQuery.trim());
      }
      const qs = params.toString();
      return qs ? `/shop?${qs}` : '/shop';
    }
    case 'product':
      return `/product/${encodeURIComponent(route.slug)}`;
    case 'blog': {
      if (route.initialCategory && route.initialCategory !== 'all') {
        return `/blog?topic=${encodeURIComponent(route.initialCategory)}`;
      }
      return '/blog';
    }
    case 'blog-post':
      return `/blog/${encodeURIComponent(route.slug)}`;
    case 'checkout':
      return '/checkout';
    case 'contact':
      return '/contact';
  }
}
