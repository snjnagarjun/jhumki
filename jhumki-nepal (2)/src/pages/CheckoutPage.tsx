import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import type {
  AppRoute,
  CartItem,
  CheckoutFormValues,
  OrderRecord,
  PaymentMethod,
} from '../types/store';
import {
  FREE_DELIVERY_THRESHOLD_NPR,
  KATHMANDU_DELIVERY_FEE_NPR,
  OUTSIDE_VALLEY_DELIVERY_FEE_NPR,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import {
  buildWhatsAppUrl,
  calculateCartTotals,
  formatNPR,
  generateOrderNumber,
  validateCheckoutForm,
} from '../utils/storeLogic';
import { usePageSEO } from '../utils/seo';
import { ResponsiveImage } from '../components/ResponsiveImage';

interface CheckoutPageProps {
  items: CartItem[];
  lastOrder: OrderRecord | null;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onNavigate: (route: AppRoute) => void;
}

const INITIAL_FORM: CheckoutFormValues = {
  fullName: '',
  phone: '',
  email: '',
  deliveryZone: 'kathmandu-valley',
  city: '',
  address: '',
  paymentMethod: 'cod',
  notes: '',
};

const PAYMENT_OPTIONS: Array<{
  value: PaymentMethod;
  label: string;
  helper: string;
}> = [
  {
    value: 'cod',
    label: 'Cash on Delivery (COD)',
    helper: 'Pay in cash or QR upon doorstep delivery',
  },
  {
    value: 'esewa',
    label: 'eSewa Wallet',
    helper: 'We will share our verified eSewa QR after confirmation',
  },
  {
    value: 'khalti',
    label: 'Khalti Digital Wallet',
    helper: 'Instant Khalti payment link sent to your phone',
  },
  {
    value: 'bank-transfer',
    label: 'Fonepay / Bank Transfer',
    helper: 'Direct Nepal bank transfer details on receipt',
  },
];

export function CheckoutPage({
  items,
  lastOrder,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onNavigate,
}: CheckoutPageProps) {
  const [form, setForm] = useState<CheckoutFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof CheckoutFormValues, string>>
  >({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  usePageSEO({
    title: 'Checkout — Jhumki Nepal',
    description:
      'Complete your Jhumki Nepal order with Cash on Delivery, eSewa, or Khalti. Fast delivery across Kathmandu Valley and nationwide in Nepal.',
    path: '/checkout',
    ogType: 'website',
  });

  const totals = calculateCartTotals(items, form.deliveryZone);

  const handleFieldChange = <K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const order: OrderRecord = {
      orderNumber: generateOrderNumber(),
      placedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      customer: { ...form },
      items: [...items],
      subtotalNpr: totals.subtotalNpr,
      deliveryFeeNpr: totals.deliveryFeeNpr,
      totalNpr: totals.totalNpr,
    };

    onPlaceOrder(order);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const receiptToShow = confirmedOrder ?? (items.length === 0 ? lastOrder : null);

  if (receiptToShow && items.length === 0) {
    const whatsappOrderLink = buildWhatsAppUrl(
      WHATSAPP_NUMBER,
      `Namaste Jhumki Nepal! I just placed Order ${receiptToShow.orderNumber} (${formatNPR(
        receiptToShow.totalNpr
      )}) under ${receiptToShow.customer.fullName}.`
    );

    const paymentLabel =
      PAYMENT_OPTIONS.find((p) => p.value === receiptToShow.customer.paymentMethod)
        ?.label ?? receiptToShow.customer.paymentMethod;

    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E6DDD0] bg-white p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[#1E6E46]">
            <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
            <p className="text-sm font-semibold">
              Order {receiptToShow.orderNumber} Confirmed — Preparing Shipment
            </p>
          </div>

          <h1 className="mt-3 font-display text-4xl font-semibold text-[#261F1E]">
            Thank you, {receiptToShow.customer.fullName}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#645855]">
            We have received your order on {receiptToShow.placedAt}. Our
            Jhamsikhel boutique team will call or message{' '}
            <strong className="font-medium text-[#261F1E]">
              {receiptToShow.customer.phone}
            </strong>{' '}
            to confirm your delivery window.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E6DDD0] py-6 text-sm sm:grid-cols-2">
            <div>
              <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#645855]">
                Delivery Address
              </h2>
              <p className="mt-2 font-medium text-[#261F1E]">
                {receiptToShow.customer.fullName}
              </p>
              <p className="text-[#645855]">{receiptToShow.customer.address}</p>
              <p className="text-[#645855]">{receiptToShow.customer.city}, Nepal</p>
              <p className="mt-1 text-[#645855]">{receiptToShow.customer.phone}</p>
            </div>
            <div>
              <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#645855]">
                Payment &amp; Delivery
              </h2>
              <p className="mt-2 font-medium text-[#261F1E]">{paymentLabel}</p>
              <p className="text-[#645855]">
                {receiptToShow.customer.deliveryZone === 'kathmandu-valley'
                  ? 'Kathmandu Valley Courier (1–2 days)'
                  : 'Nationwide Nepal Courier (2–4 days)'}
              </p>
              {receiptToShow.customer.notes && (
                <p className="mt-2 text-xs text-[#645855]">
                  Note: {receiptToShow.customer.notes}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="font-display text-xl font-semibold text-[#261F1E]">
              Order Receipt
            </h2>
            <ul className="mt-3 divide-y divide-[#E6DDD0]">
              {receiptToShow.items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#261F1E]">{item.name}</p>
                    <p className="text-xs text-[#645855]">
                      {item.color} · {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold tabular-nums text-[#261F1E]">
                    {formatNPR(item.priceNpr * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-1.5 border-t border-[#E6DDD0] pt-4 text-sm">
              <div className="flex justify-between text-[#645855]">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  {formatNPR(receiptToShow.subtotalNpr)}
                </span>
              </div>
              <div className="flex justify-between text-[#645855]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {receiptToShow.deliveryFeeNpr === 0
                    ? 'Free'
                    : formatNPR(receiptToShow.deliveryFeeNpr)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-semibold text-[#261F1E]">
                <span>Total Payable</span>
                <span className="tabular-nums">
                  {formatNPR(receiptToShow.totalNpr)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                onNavigate({ page: 'shop', initialCategory: 'all' })
              }
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#9E4455] px-7 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
            >
              Continue Shopping
            </button>
            <a
              href={whatsappOrderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E6DDD0] bg-[#FAF6F0] px-6 text-sm font-medium text-[#261F1E] transition-colors hover:border-[#1E6E46] hover:text-[#1E6E46]"
            >
              <MessageCircle className="h-4 w-4 text-[#1E6E46]" aria-hidden="true" />
              Share Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <ShoppingBag className="mx-auto h-10 w-10 text-[#D99BA5]" aria-hidden="true" />
        <h1 className="mt-4 font-display text-4xl font-semibold text-[#261F1E]">
          Your shopping bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#645855]">
          Add a kurta set, jhumka pair, potli bag, or juttis before checking out.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', initialCategory: 'all' })}
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#9E4455] px-7 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse Shop
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', initialCategory: 'all' })}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#645855] hover:text-[#9E4455]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Continue shopping
        </button>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[#261F1E]">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-[#645855]">
          Free delivery inside Kathmandu Valley on orders over{' '}
          {formatNPR(FREE_DELIVERY_THRESHOLD_NPR)}.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Customer & Delivery Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-8 rounded-2xl border border-[#E6DDD0] bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
              1. Contact Information
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-full-name"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-full-name"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  placeholder="e.g., Sita Adhikari"
                  aria-invalid={Boolean(errors.fullName)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  placeholder="98XXXXXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-[#E6DDD0] pt-6">
            <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
              2. Delivery Details
            </h2>

            <fieldset className="mt-4">
              <legend className="text-xs font-medium text-[#261F1E]">
                Delivery Zone
              </legend>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                    form.deliveryZone === 'kathmandu-valley'
                      ? 'border-[#9E4455] bg-[#F6E5E7]/45'
                      : 'border-[#E6DDD0] hover:border-[#D99BA5]'
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryZone"
                    value="kathmandu-valley"
                    checked={form.deliveryZone === 'kathmandu-valley'}
                    onChange={() =>
                      handleFieldChange('deliveryZone', 'kathmandu-valley')
                    }
                    className="mt-1 accent-[#9E4455]"
                  />
                  <div>
                    <span className="block text-sm font-medium text-[#261F1E]">
                      Kathmandu Valley
                    </span>
                    <span className="block text-xs text-[#645855]">
                      Free over {formatNPR(FREE_DELIVERY_THRESHOLD_NPR)}, else{' '}
                      {formatNPR(KATHMANDU_DELIVERY_FEE_NPR)}
                    </span>
                  </div>
                </label>

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                    form.deliveryZone === 'outside-valley'
                      ? 'border-[#9E4455] bg-[#F6E5E7]/45'
                      : 'border-[#E6DDD0] hover:border-[#D99BA5]'
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryZone"
                    value="outside-valley"
                    checked={form.deliveryZone === 'outside-valley'}
                    onChange={() =>
                      handleFieldChange('deliveryZone', 'outside-valley')
                    }
                    className="mt-1 accent-[#9E4455]"
                  />
                  <div>
                    <span className="block text-sm font-medium text-[#261F1E]">
                      Outside Valley (Nepal)
                    </span>
                    <span className="block text-xs text-[#645855]">
                      Flat courier fee {formatNPR(OUTSIDE_VALLEY_DELIVERY_FEE_NPR)}
                    </span>
                  </div>
                </label>
              </div>
            </fieldset>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  City / Municipality *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => handleFieldChange('city', e.target.value)}
                  placeholder="e.g., Lalitpur, Kathmandu, Pokhara"
                  aria-invalid={Boolean(errors.city)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.city && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Street Address &amp; Landmark *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => handleFieldChange('address', e.target.value)}
                  placeholder="e.g., Jhamsikhel Road, near Arun Thapa Chowk"
                  aria-invalid={Boolean(errors.address)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.address && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Delivery or Gift Note (Optional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                  placeholder="Preferred delivery hours or gift wrapping request"
                  className="mt-1.5 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 py-2.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#E6DDD0] pt-6">
            <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
              3. Payment Method
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PAYMENT_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                    form.paymentMethod === option.value
                      ? 'border-[#9E4455] bg-[#F6E5E7]/45'
                      : 'border-[#E6DDD0] hover:border-[#D99BA5]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={option.value}
                    checked={form.paymentMethod === option.value}
                    onChange={() =>
                      handleFieldChange('paymentMethod', option.value)
                    }
                    className="mt-1 accent-[#9E4455]"
                  />
                  <div>
                    <span className="block text-sm font-medium text-[#261F1E]">
                      {option.label}
                    </span>
                    <span className="block text-xs text-[#645855]">
                      {option.helper}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#9E4455] px-8 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
          >
            Place Order · {formatNPR(totals.totalNpr)}
          </button>
        </form>

        {/* Right: Sticky Order Summary */}
        <aside
          aria-label="Order summary"
          className="rounded-2xl border border-[#E6DDD0] bg-[#F2EBE0]/55 p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-5"
        >
          <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
            Order Summary ({totals.itemCount})
          </h2>

          <ul className="mt-5 divide-y divide-[#E6DDD0]">
            {items.map((item) => (
              <li key={item.key} className="flex gap-3.5 py-4 first:pt-0">
                <div className="w-16 shrink-0 overflow-hidden rounded-lg border border-[#E6DDD0]">
                  <ResponsiveImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClass="aspect-[3/4]"
                    fallbackLabel={item.name}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-medium leading-snug text-[#261F1E]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#645855]">
                        {item.color} · {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`Remove ${item.name} from order`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#645855] hover:bg-white hover:text-[#9E4455]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-md border border-[#E6DDD0] bg-white">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.key, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                        className="inline-flex h-8 w-8 items-center justify-center text-[#261F1E] hover:bg-[#F2EBE0]"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.75rem] text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.key, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                        className="inline-flex h-8 w-8 items-center justify-center text-[#261F1E] hover:bg-[#F2EBE0]"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold tabular-nums text-[#261F1E]">
                      {formatNPR(item.priceNpr * item.quantity)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 border-t border-[#E6DDD0] pt-5 text-sm">
            <div className="flex justify-between text-[#645855]">
              <span>Subtotal</span>
              <span className="font-medium tabular-nums text-[#261F1E]">
                {formatNPR(totals.subtotalNpr)}
              </span>
            </div>
            <div className="flex justify-between text-[#645855]">
              <span>Delivery</span>
              <span className="tabular-nums text-[#261F1E]">
                {totals.deliveryFeeNpr === 0
                  ? 'Free'
                  : formatNPR(totals.deliveryFeeNpr)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E6DDD0] pt-3 text-base font-semibold text-[#261F1E]">
              <span>Total</span>
              <span className="tabular-nums">{formatNPR(totals.totalNpr)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
