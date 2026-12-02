import type { AppRoute } from '../types/store';
import {
  CATEGORIES,
  STORE_ADDRESS,
  STORE_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { buildWhatsAppUrl, routeToUrl } from '../utils/storeLogic';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  const whatsappHref = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    'Namaste Jhumki Nepal! I have a question about your collection.'
  );

  return (
    <footer className="mt-20 border-t border-[#E6DDD0] bg-[#F2EBE0]/70 text-[#645855]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <a
              href="/"
              onClick={(e) => handleLink(e, { page: 'home' })}
              className="font-display text-2xl font-semibold text-[#261F1E]"
            >
              Jhumki Nepal
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#645855]">
              Thoughtfully curated women’s clothing, antique gold jewellery,
              embroidered bags, artisanal juttis, and Himalayan pashmina crafted
              in Nepal.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#261F1E]">
              Shop Categories
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {CATEGORIES.map((category) => {
                const route: AppRoute = {
                  page: 'shop',
                  initialCategory: category.slug,
                };
                return (
                  <li key={category.slug}>
                    <a
                      href={routeToUrl(route)}
                      onClick={(e) => handleLink(e, route)}
                      className="transition-colors hover:text-[#9E4455]"
                    >
                      {category.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#261F1E]">
              Journal &amp; Care
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="/blog"
                  onClick={(e) =>
                    handleLink(e, { page: 'blog', initialCategory: 'all' })
                  }
                  className="transition-colors hover:text-[#9E4455]"
                >
                  Style Journal
                </a>
              </li>
              <li>
                <a
                  href="/shop"
                  onClick={(e) =>
                    handleLink(e, { page: 'shop', initialCategory: 'all' })
                  }
                  className="transition-colors hover:text-[#9E4455]"
                >
                  New Arrivals
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, { page: 'contact' })}
                  className="transition-colors hover:text-[#9E4455]"
                >
                  Contact &amp; Sizing Help
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#9E4455]"
                >
                  WhatsApp Stylist ({WHATSAPP_DISPLAY})
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#261F1E]">
              Kathmandu Showroom
            </h2>
            <address className="mt-3 space-y-2 text-sm not-italic leading-relaxed">
              <p>{STORE_ADDRESS}</p>
              <p>Sun–Fri: 10:00 AM – 7:30 PM</p>
              <p>Saturday: 11:00 AM – 6:00 PM</p>
              <p>
                <a
                  href={`mailto:${STORE_EMAIL}`}
                  className="underline decoration-[#D99BA5] underline-offset-4 hover:text-[#9E4455]"
                >
                  {STORE_EMAIL}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E6DDD0] pt-6 text-xs text-[#645855] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jhumki Nepal. All prices in Nepalese Rupees (NPR).</p>
          <p>Free Kathmandu Valley delivery on orders over NPR 5,000 · Nationwide courier across Nepal</p>
        </div>
      </div>
    </footer>
  );
}
