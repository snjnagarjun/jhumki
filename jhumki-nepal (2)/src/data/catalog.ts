import type { CategoryInfo, Product } from '../types/store';

export const STORE_IMAGES = {
  hero: '/src/assets/images/hero_jhumki_collection_1796208310641.jpg',
  clothing: '/src/assets/images/product_clothing_kurta_1796208311401.jpg',
  jewellery: '/src/assets/images/product_jewellery_jhumka_1796208313146.jpg',
  bags: '/src/assets/images/product_bags_potli_1796208311140.jpg',
  footwear: '/src/assets/images/product_footwear_juttis_1796208313235.jpg',
  accessories: '/src/assets/images/product_accessories_pashmina_1796208314292.jpg',
} as const;

export const WHATSAPP_NUMBER = '9779801122334';
export const WHATSAPP_DISPLAY = '+977 980-1122334';
export const STORE_EMAIL = 'namaste@jhumkinepal.com';
export const STORE_ADDRESS = 'Jhamsikhel Road, Ward 3, Lalitpur, Kathmandu Valley, Nepal';
export const FREE_DELIVERY_THRESHOLD_NPR = 5000;
export const KATHMANDU_DELIVERY_FEE_NPR = 150;
export const OUTSIDE_VALLEY_DELIVERY_FEE_NPR = 250;

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'clothing',
    name: 'Clothing',
    tagline: 'Chanderi silks & tailored kurtas',
    description: 'Hand-embroidered kurta sets, organza sarees, and breathable festive silhouettes made for Nepali celebrations.',
    image: STORE_IMAGES.clothing,
    imageAlt: 'Ivory and dusty rose embroidered Chanderi silk kurta set with organza dupatta by Jhumki Nepal',
  },
  {
    slug: 'jewellery',
    name: 'Jewellery',
    tagline: 'Antique gold & pearl jhumkas',
    description: 'Handcrafted Nepali kundan jhumkas, chandbalis, and heirloom-inspired necklaces finished in matte antique gold.',
    image: STORE_IMAGES.jewellery,
    imageAlt: 'Handcrafted Nepali antique gold and freshwater pearl kundan jhumka earrings on warm stone',
  },
  {
    slug: 'bags',
    name: 'Bags',
    tagline: 'Zardozi potlis & evening clutches',
    description: 'Silk potli pouches and structured velvet clutches embroidered with pearl handles and fine metallic threadwork.',
    image: STORE_IMAGES.bags,
    imageAlt: 'Blush pink silk potli clutch bag with gold zardozi embroidery and pearl wrist strap',
  },
  {
    slug: 'footwear',
    name: 'Footwear',
    tagline: 'Embroidered suede juttis & flats',
    description: 'Double-cushioned handcrafted juttis and festive sandals designed for effortless all-day comfort.',
    image: STORE_IMAGES.footwear,
    imageAlt: 'Pair of dusty rose suede embroidered Nepali juttis with gold floral threadwork',
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'Cashmere pashminas & hair jewels',
    description: 'Handwoven Himalayan pashmina wraps, silk dupattas, and freshwater pearl hair clips to complete every ensemble.',
    image: STORE_IMAGES.accessories,
    imageAlt: 'Handwoven pale rose Nepali cashmere pashmina shawl beside a freshwater pearl hair clip',
  },
];

export const CATEGORY_LABELS: Record<CategoryInfo['slug'], string> = {
  clothing: 'Clothing',
  jewellery: 'Jewellery',
  bags: 'Bags',
  footwear: 'Footwear',
  accessories: 'Accessories',
};

export const PRODUCTS: Product[] = [
  {
    id: 'jn-001',
    slug: 'patan-embroidered-chanderi-kurta-set',
    name: 'Patan Embroidered Chanderi Kurta Set',
    category: 'clothing',
    priceNpr: 8450,
    shortDescription: 'Ivory Chanderi silk kurta paired with straight trousers and a blush organza dupatta.',
    description:
      'Cut in airy Chanderi silk lined with soft mulmul cotton, the Patan Kurta Set features delicate floral resham and antique zari embroidery along the neckline and cuffs. Paired with straight-fit trousers and a hand-scalloped blush organza dupatta for daytime pujas, engagements, and festive dinners.',
    materialsAndCare: [
      'Pure Chanderi silk outer with 100% breathable cotton mulmul lining',
      'Sheer blush silk-organza dupatta (2.35 m) with hand-finished edges',
      'Dry clean only; steam lightly on reverse side',
      'Tailored in our Patan atelier',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory & Blush', hex: '#E8C5C9' },
      { name: 'Warm Cream', hex: '#EFE5D6' },
      { name: 'Dusty Rose', hex: '#C98A95' },
    ],
    image: STORE_IMAGES.clothing,
    imageAlt: 'Patan Embroidered Chanderi Kurta Set in ivory with a blush pink sheer organza dupatta on wooden valet',
    gallery: [
      {
        src: STORE_IMAGES.clothing,
        alt: 'Full view of Patan Embroidered Chanderi Kurta Set with blush organza dupatta',
        label: 'Full Set',
        objectPosition: 'center center',
      },
      {
        src: STORE_IMAGES.clothing,
        alt: 'Close detail of floral embroidery on the Chanderi silk kurta neckline',
        label: 'Embroidery Detail',
        objectPosition: '50% 25%',
        scaleClass: 'scale-125',
      },
      {
        src: STORE_IMAGES.hero,
        alt: 'Editorial styled look of the ivory and dusty rose silk kurta set worn with gold jhumkas',
        label: 'Styled Look',
        objectPosition: '50% 35%',
      },
    ],
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    createdAt: '2026-11-28',
    tags: ['kurta', 'silk', 'festive', 'chanderi', 'dupatta', 'wedding'],
  },
  {
    id: 'jn-002',
    slug: 'bhaktapur-antique-kundan-jhumkas',
    name: 'Bhaktapur Antique Kundan Jhumkas',
    category: 'jewellery',
    priceNpr: 2850,
    shortDescription: 'Hand-cast antique matte gold dome jhumkas strung with luminous freshwater pearls.',
    description:
      'Inspired by Newari courtyard latticework, our signature Bhaktapur Jhumkas balance sculptural presence with featherlight comfort. Each bell dome is set with uncut kundan stones and edged with hand-knotted ivory pearl drops.',
    materialsAndCare: [
      '22k matte antique gold plating over nickel-free brass',
      'Glass kundan stones with genuine freshwater seed pearls',
      'Weight: 14g per earring with cushioned push-back clasp',
      'Store in the included cotton pouch away from perfume and moisture',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Antique Gold & Pearl', hex: '#C59B52' },
      { name: 'Rose Gold & Pearl', hex: '#CE968C' },
    ],
    image: STORE_IMAGES.jewellery,
    imageAlt: 'Bhaktapur Antique Kundan Jhumkas with pearl drops resting on warm cream travertine stone',
    gallery: [
      {
        src: STORE_IMAGES.jewellery,
        alt: 'Pair of Bhaktapur Antique Kundan Jhumkas on travertine slab',
        label: 'Pair View',
        objectPosition: 'center center',
      },
      {
        src: STORE_IMAGES.jewellery,
        alt: 'Macro close-up of filigree dome and pearl drops on antique gold jhumka',
        label: 'Filigree Macro',
        objectPosition: '60% 62%',
        scaleClass: 'scale-125',
      },
    ],
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    createdAt: '2026-11-26',
    tags: ['jhumka', 'earrings', 'kundan', 'gold', 'pearl', 'bridal', 'festive'],
  },
  {
    id: 'jn-003',
    slug: 'gulabi-zardozi-silk-potli',
    name: 'Gulabi Zardozi Silk Potli',
    category: 'bags',
    priceNpr: 3650,
    shortDescription: 'Blush raw silk potli embellished with antique gold zardozi florals and braided pearl strap.',
    description:
      'Hand-embroidered over 18 hours by master karigars, the Gulabi Potli holds your phone, lipstick, and cards comfortably while elevating sarees and lehengas alike. Finished with a structured satin lining, drawstring pearl tassels, and a braided wrist handle.',
    materialsAndCare: [
      'Pure mulberry raw silk exterior with blush satin interior lining',
      'Hand-worked antique dabka, cutdana, and pearl zardozi embroidery',
      'Dimensions: 21 cm × 19 cm — fits all standard smartphones',
      'Spot clean gently with a soft dry cloth',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Blush Pink', hex: '#DFA5AD' },
      { name: 'Champagne Ivory', hex: '#E8DEC9' },
      { name: 'Deep Rose', hex: '#A85767' },
    ],
    image: STORE_IMAGES.bags,
    imageAlt: 'Gulabi Zardozi Silk Potli evening bag in blush pink with antique gold embroidery and pearl strap',
    gallery: [
      {
        src: STORE_IMAGES.bags,
        alt: 'Front view of Gulabi Zardozi Silk Potli standing on warm limestone block',
        label: 'Front View',
        objectPosition: 'center center',
      },
      {
        src: STORE_IMAGES.bags,
        alt: 'Close-up of hand-worked antique gold floral zardozi motif on blush silk',
        label: 'Zardozi Detail',
        objectPosition: '50% 62%',
        scaleClass: 'scale-125',
      },
    ],
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    createdAt: '2026-11-25',
    tags: ['potli', 'clutch', 'evening bag', 'zardozi', 'wedding', 'pink'],
  },
  {
    id: 'jn-004',
    slug: 'lalitpur-floral-suede-juttis',
    name: 'Lalitpur Floral Suede Juttis',
    category: 'footwear',
    priceNpr: 3400,
    shortDescription: 'Dusty rose micro-suede juttis with ivory and gold botanical thread embroidery.',
    description:
      'Hand-stitched with double-layer memory foam cushioning and a supple tan leather lining, our Lalitpur Juttis require zero break-in time. Subtle botanical embroidery in ivory silk and muted gold thread pairs seamlessly with both ethnic wear and cropped linen trousers.',
    materialsAndCare: [
      'Soft dusty rose vegan suede upper with cushioned breathable lining',
      'Hand-embroidered ivory silk and zari botanical motif',
      'Anti-slip flexible sole suitable for stone courtyards and indoor venues',
      'Brush lightly with a soft suede brush; keep dry',
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    colors: [
      { name: 'Dusty Rose', hex: '#C6888F' },
      { name: 'Warm Sand', hex: '#D8C5AE' },
    ],
    image: STORE_IMAGES.footwear,
    imageAlt: 'Pair of Lalitpur Floral Suede Juttis in dusty rose with ivory and gold embroidery on stone',
    gallery: [
      {
        src: STORE_IMAGES.footwear,
        alt: 'Three-quarter angle of Lalitpur Floral Suede Juttis pair',
        label: 'Pair View',
        objectPosition: 'center center',
      },
      {
        src: STORE_IMAGES.footwear,
        alt: 'Close view of delicate ivory floral threadwork on toe box',
        label: 'Toe Embroidery',
        objectPosition: '58% 68%',
        scaleClass: 'scale-125',
      },
    ],
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    createdAt: '2026-11-24',
    tags: ['juttis', 'flats', 'mojari', 'footwear', 'embroidered', 'comfortable'],
  },
  {
    id: 'jn-005',
    slug: 'mustang-handwoven-rose-pashmina',
    name: 'Mustang Handwoven Rose Pashmina',
    category: 'accessories',
    priceNpr: 6900,
    shortDescription: 'Featherlight Grade-A Nepali cashmere pashmina woven in a soft morning-rose herringbone.',
    description:
      'Loomed by hand in Kathmandu from ethical Himalayan Changra wool, our Mustang Pashmina offers effortless warmth for crisp Kathmandu evenings without adding bulk. Finished with hand-twisted fringe tassels in an understated rose-blush hue.',
    materialsAndCare: [
      '100% Grade-A Himalayan cashmere pashmina (200 cm × 70 cm)',
      'Hand-twisted fringe edges crafted on traditional wooden looms',
      'Dry clean or hand wash cold with mild wool wash; dry flat',
      'Includes breathable heirloom linen storage wrap',
    ],
    sizes: ['One Size (200 × 70 cm)'],
    colors: [
      { name: 'Morning Rose', hex: '#E6BDC2' },
      { name: 'Oatmeal Cream', hex: '#E8DFD1' },
      { name: 'Warm Taupe', hex: '#BBA99B' },
    ],
    image: STORE_IMAGES.accessories,
    imageAlt: 'Mustang Handwoven Rose Pashmina shawl draped gracefully on a warm cream ceramic plinth',
    gallery: [
      {
        src: STORE_IMAGES.accessories,
        alt: 'Full drape view of Mustang Handwoven Rose Pashmina shawl',
        label: 'Full Drape',
        objectPosition: 'center center',
      },
      {
        src: STORE_IMAGES.accessories,
        alt: 'Close weave view of fine herringbone cashmere texture and hand-knotted tassels',
        label: 'Weave & Fringe',
        objectPosition: '35% 75%',
        scaleClass: 'scale-125',
      },
    ],
    isNewArrival: false,
    isFeatured: true,
    inStock: true,
    createdAt: '2026-11-20',
    tags: ['pashmina', 'shawl', 'cashmere', 'winter', 'nepali', 'gift'],
  },
  {
    id: 'jn-006',
    slug: 'pokhara-rose-organza-festive-set',
    name: 'Pokhara Rose-Draped Festive Ensemble',
    category: 'clothing',
    priceNpr: 11800,
    shortDescription: 'Three-piece festive silk kurta, wide palazzo, and scalloped antique-bordered dupatta.',
    description:
      'Seen in our Kathmandu courtyard campaign, the Pokhara Ensemble pairs an ivory hand-embroidered silk kurta with a rich dusty-rose woven dupatta framed in heirloom zari borders. Tailored for wedding receptions, Dashain gatherings, and Teej celebrations.',
    materialsAndCare: [
      'Raw silk blend kurta & trouser with pure soft cotton lining',
      'Handloom dusty rose tissue-silk dupatta with antique zari border',
      'Dry clean only',
      'Custom sleeve/hem alteration available at our Jhamsikhel boutique',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory & Antique Rose', hex: '#C4838D' },
      { name: 'Soft Champagne', hex: '#E4D5BE' },
    ],
    image: STORE_IMAGES.hero,
    imageAlt: 'Model wearing the Pokhara Rose-Draped Festive Ensemble in a sunlit Kathmandu sandstone courtyard',
    gallery: [
      {
        src: STORE_IMAGES.hero,
        alt: 'Full editorial look of Pokhara Rose-Draped Festive Ensemble',
        label: 'Campaign Look',
        objectPosition: '50% 35%',
      },
      {
        src: STORE_IMAGES.clothing,
        alt: 'Studio garment view showing detailed neckline and organza drape',
        label: 'Studio Detail',
        objectPosition: 'center center',
      },
    ],
    isNewArrival: false,
    isFeatured: true,
    inStock: true,
    createdAt: '2026-11-18',
    tags: ['festive', 'wedding', 'kurta', 'silk', 'anarkali', 'campaign'],
  },
  {
    id: 'jn-007',
    slug: 'chandra-pearl-kundan-chandbalis',
    name: 'Chandra Pearl & Kundan Chandbalis',
    category: 'jewellery',
    priceNpr: 2250,
    shortDescription: 'Crescent-drop chandbali earrings with delicate pearl edging and luminous kundan inlays.',
    description:
      'Designed for effortless movement from afternoon receptions to evening dinners, the Chandra Chandbalis echo classic crescent motifs in warm antique gold with tiny clustered seed pearls that catch candlelight softly.',
    materialsAndCare: [
      'Antique gold-toned hypoallergenic brass alloy',
      'Hand-set kundan mirrors and freshwater seed pearls',
      'Lightweight 11g per earring',
      'Wipe gently with a dry microfiber cloth after wear',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Antique Gold', hex: '#C59B52' },
      { name: 'Soft Blush Pearl', hex: '#E8C9CC' },
    ],
    image: STORE_IMAGES.jewellery,
    imageAlt: 'Chandra Pearl and Kundan Chandbali antique gold earrings styled on cream stone',
    gallery: [
      {
        src: STORE_IMAGES.jewellery,
        alt: 'Close view of antique gold kundan earrings with pearl edges',
        label: 'Studio View',
        objectPosition: '42% 38%',
        scaleClass: 'scale-110',
      },
    ],
    isNewArrival: false,
    inStock: true,
    createdAt: '2026-11-15',
    tags: ['chandbali', 'earrings', 'pearl', 'kundan', 'jewellery'],
  },
  {
    id: 'jn-008',
    slug: 'jhamsikhel-velvet-evening-potli',
    name: 'Jhamsikhel Velvet Evening Clutch',
    category: 'bags',
    priceNpr: 4250,
    shortDescription: 'Plush rose-mauve silk velvet drawstring pouch with multi-strand pearl handle.',
    description:
      'A slightly roomier evening silhouette crafted in lustrous silk velvet for winter weddings in Kathmandu. The structured base sits neatly on dining tables while the pearl handle slips comfortably over the wrist.',
    materialsAndCare: [
      'Plush micro-silk velvet with hand-beaded antique gold floral medallion',
      'Detachable braided pearl wrist strap + hidden interior card pocket',
      'Dimensions: 23 cm × 20 cm',
      'Store stuffed with tissue paper in dust bag',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Rose Mauve', hex: '#C88996' },
      { name: 'Wine Plum', hex: '#7D3C4B' },
    ],
    image: STORE_IMAGES.bags,
    imageAlt: 'Jhamsikhel Velvet Evening Clutch with pearl braided handle and antique gold motifs',
    gallery: [
      {
        src: STORE_IMAGES.bags,
        alt: 'Jhamsikhel Velvet Evening Clutch front detail',
        label: 'Front View',
        objectPosition: '50% 45%',
        scaleClass: 'scale-110',
      },
    ],
    isNewArrival: false,
    inStock: true,
    createdAt: '2026-11-12',
    tags: ['clutch', 'velvet', 'potli', 'evening', 'wedding', 'bag'],
  },
  {
    id: 'jn-009',
    slug: 'durbar-pearl-trimmed-juttis',
    name: 'Durbar Pearl-Trimmed Festive Juttis',
    category: 'footwear',
    priceNpr: 3950,
    shortDescription: 'Ivory and blush embroidered bridal-ready juttis finished with delicate pearl piping.',
    description:
      'Created for brides and bridesmaids who want poise without heel fatigue. Intricate champagne gold and ivory beadwork trims the vamp, paired with an ultra-soft leather-lined footbed.',
    materialsAndCare: [
      'Hand-embroidered silk & suede upper with micro-pearl border',
      'Double-padded insole for 10+ hours of comfortable standing',
      'Handcrafted by Nepali footwear artisans',
      'Keep in cloth dust bag between wears',
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40'],
    colors: [
      { name: 'Blush Ivory', hex: '#EAD7D7' },
      { name: 'Antique Rose', hex: '#C2828A' },
    ],
    image: STORE_IMAGES.footwear,
    imageAlt: 'Durbar Pearl-Trimmed Festive Juttis in blush suede with gold embroidery',
    gallery: [
      {
        src: STORE_IMAGES.footwear,
        alt: 'Durbar Pearl-Trimmed Festive Juttis side profile',
        label: 'Profile View',
        objectPosition: '42% 55%',
        scaleClass: 'scale-110',
      },
    ],
    isNewArrival: false,
    inStock: true,
    createdAt: '2026-11-10',
    tags: ['bridal', 'juttis', 'flats', 'pearl', 'footwear'],
  },
  {
    id: 'jn-010',
    slug: 'himalayan-freshwater-pearl-barrette',
    name: 'Himalayan Freshwater Pearl Hair Barrette',
    category: 'accessories',
    priceNpr: 1450,
    shortDescription: 'Hand-wired freshwater pearl cluster hair clip set on a brushed gold French clasp.',
    description:
      'An understated finishing touch for low chignons, half-up waves, or braided festive hairstyles. Hand-wired with natural freshwater pearls on a sturdy non-slip gold barrette that holds fine and thick hair securely.',
    materialsAndCare: [
      'Natural freshwater baroque and round pearls',
      'Brushed 18k gold-plated brass French clasp (8.5 cm)',
      'Hand-assembled in Kathmandu',
      'Keep dry and store flat in the velvet box provided',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Ivory Pearl & Gold', hex: '#F3ECE2' },
    ],
    image: STORE_IMAGES.accessories,
    imageAlt: 'Himalayan Freshwater Pearl Hair Barrette resting on cream linen beside a rose pashmina',
    gallery: [
      {
        src: STORE_IMAGES.accessories,
        alt: 'Close-up of freshwater pearl cluster hair clip on warm linen',
        label: 'Pearl Detail',
        objectPosition: '72% 86%',
        scaleClass: 'scale-150',
      },
      {
        src: STORE_IMAGES.accessories,
        alt: 'Styled pairing of pearl hair barrette with rose pashmina',
        label: 'Styled Pairing',
        objectPosition: 'center center',
      },
    ],
    isNewArrival: false,
    inStock: true,
    createdAt: '2026-11-08',
    tags: ['hair clip', 'barrette', 'pearl', 'bridal', 'accessories'],
  },
  {
    id: 'jn-011',
    slug: 'swayambhu-linen-silk-tunic',
    name: 'Swayambhu Embroidered Linen-Silk Kurta',
    category: 'clothing',
    priceNpr: 5200,
    shortDescription: 'Breathable warm-ivory linen-silk straight kurta with tonal blush floral placket.',
    description:
      'Designed for effortless everyday elegance—from Patan gallery brunches to family lunches. Woven from a luminous linen-silk blend that softens with every wear, accented with tonal rose threadwork along the yoke.',
    materialsAndCare: [
      '60% handloom linen, 40% mulberry silk',
      'Relaxed straight cut with concealed side pockets',
      'Gentle cold hand wash or dry clean',
      'Pre-shrunk and tailored in Nepal',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Ivory', hex: '#F2E8D9' },
      { name: 'Petal Blush', hex: '#E9C6CC' },
    ],
    image: STORE_IMAGES.clothing,
    imageAlt: 'Swayambhu Embroidered Linen-Silk Kurta in warm ivory with subtle blush threadwork',
    gallery: [
      {
        src: STORE_IMAGES.clothing,
        alt: 'Swayambhu Embroidered Linen-Silk Kurta front view',
        label: 'Front View',
        objectPosition: '42% 38%',
        scaleClass: 'scale-115',
      },
    ],
    isNewArrival: false,
    inStock: true,
    createdAt: '2026-11-05',
    tags: ['kurta', 'linen', 'daywear', 'casual', 'ivory'],
  },
  {
    id: 'jn-012',
    slug: 'rani-heirloom-kundan-jhumka-set',
    name: 'Rani Heirloom Kundan Jhumka & Tikka Set',
    category: 'jewellery',
    priceNpr: 4600,
    shortDescription: 'Bridal-grade antique gold jhumkas paired with a matching pearl-dropped maang tikka.',
    description:
      'Our heirloom pairing created for Nepali weddings and festive milestones. Combines full-bell kundan jhumkas with a delicate coordinating maang tikka finished in soft pearl clusters and antique matte gold.',
    materialsAndCare: [
      '22k matte gold-plated brass with hand-set kundan',
      'Includes matching pair of jhumkas + pearl-beaded maang tikka',
      'Nickel-free, skin-safe finish for all-day ceremonies',
      'Presented in a blush keepsake jewellery box',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Antique Gold', hex: '#C2974E' },
    ],
    image: STORE_IMAGES.jewellery,
    imageAlt: 'Rani Heirloom Kundan Jhumka and Maang Tikka Set in antique gold with pearl drops',
    gallery: [
      {
        src: STORE_IMAGES.jewellery,
        alt: 'Rani Heirloom Kundan Jhumka set macro shot',
        label: 'Set Detail',
        objectPosition: '50% 50%',
      },
    ],
    isNewArrival: false,
    inStock: true,
    createdAt: '2026-11-02',
    tags: ['bridal', 'tikka', 'jhumka', 'wedding', 'kundan', 'set'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
}
