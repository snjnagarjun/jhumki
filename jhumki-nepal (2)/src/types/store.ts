export type CategorySlug =
  | 'clothing'
  | 'jewellery'
  | 'bags'
  | 'footwear'
  | 'accessories';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductGalleryView {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
  scaleClass?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  priceNpr: number;
  compareAtNpr?: number;
  shortDescription: string;
  description: string;
  materialsAndCare: string[];
  sizes: string[];
  colors: ProductColor[];
  image: string;
  imageAlt: string;
  gallery: ProductGalleryView[];
  isNewArrival: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  createdAt: string; // ISO date string for Newest First sorting
  tags: string[];
}

export interface CartItem {
  key: string; // productId::size::color
  productId: string;
  slug: string;
  name: string;
  category: CategorySlug;
  priceNpr: number;
  image: string;
  imageAlt: string;
  size: string;
  color: string;
  colorHex: string;
  quantity: number;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc';

export interface FilterState {
  query: string;
  category: CategorySlug | 'all';
  minPrice: number | null;
  maxPrice: number | null;
  sort: SortOption;
}

export type DeliveryZone = 'kathmandu-valley' | 'outside-valley';

export type PaymentMethod = 'cod' | 'esewa' | 'khalti' | 'bank-transfer';

export interface CheckoutFormValues {
  fullName: string;
  phone: string;
  email: string;
  deliveryZone: DeliveryZone;
  city: string;
  address: string;
  paymentMethod: PaymentMethod;
  notes: string;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  customer: CheckoutFormValues;
  items: CartItem[];
  subtotalNpr: number;
  deliveryFeeNpr: number;
  totalNpr: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type BlogCategory = 'Fashion Tips' | 'Jewellery Pairing' | 'Outfit Ideas';

export interface BlogSection {
  heading: string;
  body: string;
  tip?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  sections: BlogSection[];
  shopTheLookProductSlugs: string[];
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'shop'; initialCategory?: CategorySlug | 'all'; initialQuery?: string }
  | { page: 'product'; slug: string }
  | { page: 'blog'; initialCategory?: BlogCategory | 'all' }
  | { page: 'blog-post'; slug: string }
  | { page: 'checkout' }
  | { page: 'contact' };
