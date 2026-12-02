import type { BlogPost } from '../types/store';
import { STORE_IMAGES } from './catalog';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'pairing-antique-gold-jhumkas-with-festive-silks',
    title: 'Pairing Antique Gold Jhumkas with Festive Silks',
    category: 'Jewellery Pairing',
    publishedAt: 'November 24, 2026',
    readTime: '4 min read',
    author: 'Prakriti Shrestha',
    excerpt:
      'How to balance intricate kundan bell earrings with Chanderi kurtas, organza dupattas, and sunlit daytime wedding palettes.',
    coverImage: STORE_IMAGES.jewellery,
    coverAlt: 'Antique gold and freshwater pearl kundan jhumka earrings styled on warm stone with blush silk',
    sections: [
      {
        heading: 'Match the Metal Undertone to Your Fabric',
        body: 'High-shine yellow gold can overpower soft ivory, blush, and pistachio fabrics. Matte antique gold with tiny freshwater pearl drops harmonises naturally with handloom Chanderi silk and sheer organza, letting both the embroidery and jewellery breathe.',
        tip: 'When your neckline already carries resham or zari embroidery, skip a heavy necklace and let sculptural jhumkas frame your face.',
      },
      {
        heading: 'Balance Earring Scale with Hair & Dupatta Drape',
        body: 'If you are pinning an organza dupatta across one shoulder, sweep your hair into a soft low chignon so the bell movement of your jhumkas stays visible. Pair a mid-weight jhumka (12–16 grams) with a delicate pearl clip for effortless ceremony-to-dinner comfort.',
      },
      {
        heading: 'Tie the Ensemble Together with One Finishing Accent',
        body: 'Echo the pearl edging of your earrings through a braided-handle potli bag rather than matching every piece identically. That subtle repetition looks curated, modern, and distinctly Kathmandu boutique.',
      },
    ],
    shopTheLookProductSlugs: [
      'bhaktapur-antique-kundan-jhumkas',
      'patan-embroidered-chanderi-kurta-set',
      'gulabi-zardozi-silk-potli',
    ],
  },
  {
    id: 'blog-2',
    slug: 'building-a-capsule-festive-wardrobe-for-kathmandu-weddings',
    title: 'Building a Capsule Festive Wardrobe for Kathmandu Weddings',
    category: 'Outfit Ideas',
    publishedAt: 'November 18, 2026',
    readTime: '5 min read',
    author: 'Aarati Gurung',
    excerpt:
      'Five versatile Nepali boutique staples—from an ivory Chanderi kurta to rose suede juttis—that remix cleanly across Mehendi, Swayambar, and Reception.',
    coverImage: STORE_IMAGES.hero,
    coverAlt: 'Nepali woman in an ivory and dusty rose silk kurta set in a sunlit Kathmandu sandstone courtyard',
    sections: [
      {
        heading: 'Start with a Luminous Warm Neutral Base',
        body: 'Instead of buying a single-wear outfit for every invitation, anchor your festive wardrobe with an ivory-and-blush silk kurta set. In daylight courtyard ceremonies, ivory reflects natural warmth; at evening dinners, swapping in antique gold jewellery transforms it immediately.',
      },
      {
        heading: 'Layer Smartly for Crisp Valley Evenings',
        body: 'Kathmandu temperatures drop swiftly once the sun slips behind the hills. A handwoven rose-blush Himalayan pashmina drapes over embroidered kurtas or sarees without hiding your silhouette, offering real warmth without bulky coats.',
        tip: 'Fold your pashmina lengthwise into a sleek stole and drape it over both forearms for formal wedding photographs.',
      },
      {
        heading: 'Choose Cushioned Artisanal Footwear',
        body: 'Stone-paved heritage courtyards and multi-hour receptions reward thoughtful footwear. Embroidered suede juttis in dusty rose elongate the leg cleanly under straight trousers and lehengas while keeping your feet comfortable well past midnight.',
      },
    ],
    shopTheLookProductSlugs: [
      'pokhara-rose-organza-festive-set',
      'lalitpur-floral-suede-juttis',
      'mustang-handwoven-rose-pashmina',
    ],
  },
  {
    id: 'blog-3',
    slug: 'caring-for-handwoven-nepali-pashmina-and-silk-organza',
    title: 'How to Care for Handwoven Nepali Pashmina & Silk Organza',
    category: 'Fashion Tips',
    publishedAt: 'November 10, 2026',
    readTime: '3 min read',
    author: 'Sujata Shakya',
    excerpt:
      'Simple atelier-tested habits to preserve delicate cashmere fibres, prevent zari tarnish, and keep your favourite festive pieces looking new for years.',
    coverImage: STORE_IMAGES.accessories,
    coverAlt: 'Handwoven pale rose Nepali cashmere pashmina shawl draped over ceramic plinth with pearl barrette',
    sections: [
      {
        heading: 'Let Handloom Fibres Rest Between Wears',
        body: 'Pure Himalayan cashmere and Chanderi silk recover their natural loft when aired out for 24 hours after wearing. Hang kurtas on padded wooden hangers and lay pashmina shawls flat rather than clamping them with wire clips.',
      },
      {
        heading: 'Store in Breathable Cotton or Muslin',
        body: 'Plastic garment bags trap humidity during Nepal’s monsoon months and can dull antique zari threadwork. Wrap embroidered pieces and silk potlis in unbleached cotton muslin with a sprig of dried lavender or cedar.',
        tip: 'Always refold pashminas and silk sarees along different crease lines every few months to prevent permanent fold marks.',
      },
      {
        heading: 'Steam Gently, Never Press Directly',
        body: 'Use a handheld garment steamer held three centimetres away from organza dupattas and resham embroidery. Direct iron heat flattens silk lustre and can snag delicate zardozi beads.',
      },
    ],
    shopTheLookProductSlugs: [
      'mustang-handwoven-rose-pashmina',
      'himalayan-freshwater-pearl-barrette',
      'swayambhu-linen-silk-tunic',
    ],
  },
  {
    id: 'blog-4',
    slug: 'day-to-evening-styling-patan-brunch-to-dinner',
    title: 'Day-to-Evening Styling: From Patan Brunch to Candlelit Dinner',
    category: 'Outfit Ideas',
    publishedAt: 'November 2, 2026',
    readTime: '4 min read',
    author: 'Prakriti Shrestha',
    excerpt:
      'Three effortless accessory swaps—chandbalis, a velvet potli, and pearl-trimmed juttis—that take a relaxed linen-silk kurta straight into evening.',
    coverImage: STORE_IMAGES.bags,
    coverAlt: 'Blush pink zardozi embroidered potli clutch with braided pearl handle on warm limestone',
    sections: [
      {
        heading: 'Keep Daytime Silhouettes Clean and Unfussy',
        body: 'Begin the afternoon in a breathable warm-ivory linen-silk kurta paired with minimal pearl hair accents and soft flats. Natural textiles keep you cool during sunny Patan strolls while maintaining a polished drape.',
      },
      {
        heading: 'Swap Your Tote for a Zardozi Potli After Dusk',
        body: 'Nothing shifts an outfit from daytime casual to evening celebration faster than changing your bag. Tuck a rose silk or velvet potli into your workday tote so you can transition in seconds before dinner.',
      },
      {
        heading: 'Finish with Luminous Ear Drama',
        body: 'Clip in freshwater pearl chandbalis and add a swipe of rose-berry lip tint. Because your base silhouette stays serene, the antique gold details stand out with effortless grace.',
      },
    ],
    shopTheLookProductSlugs: [
      'swayambhu-linen-silk-tunic',
      'jhamsikhel-velvet-evening-potli',
      'chandra-pearl-kundan-chandbalis',
      'durbar-pearl-trimmed-juttis',
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
