import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/storeLogic';

interface WhatsAppButtonProps {
  message?: string;
}

export function WhatsAppButton({
  message = 'Namaste Jhumki Nepal! I have a quick question about sizing and availability.',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(WHATSAPP_NUMBER, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ask a quick question on WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex h-11 items-center gap-2 rounded-full bg-[#1E6E46] px-4 text-xs font-medium text-white shadow-lg transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#175737] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
