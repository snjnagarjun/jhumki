import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  addItemToCart,
  calculateCartTotals,
  filterAndSortProducts,
  formatNPR,
  parseRoute,
  removeCartItem,
  routeToUrl,
  updateCartItemQuantity,
  validateCheckoutForm,
  validateContactForm,
} from './storeLogic';

test('formatNPR formats Nepali Rupee amounts with comma separators', () => {
  assert.equal(formatNPR(4850), 'NPR 4,850');
  assert.equal(formatNPR(11800), 'NPR 11,800');
  assert.equal(formatNPR(0), 'NPR 0');
  assert.equal(formatNPR(-200), 'NPR 0');
});

test('filterAndSortProducts filters by category, query, and price range', () => {
  const jewellery = filterAndSortProducts(PRODUCTS, {
    query: '',
    category: 'jewellery',
    minPrice: null,
    maxPrice: null,
    sort: 'newest',
  });
  assert.ok(jewellery.length >= 2);
  assert.ok(jewellery.every((p) => p.category === 'jewellery'));

  const searchResult = filterAndSortProducts(PRODUCTS, {
    query: 'pashmina',
    category: 'all',
    minPrice: null,
    maxPrice: null,
    sort: 'newest',
  });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].slug, 'mustang-handwoven-rose-pashmina');

  const budgetResult = filterAndSortProducts(PRODUCTS, {
    query: '',
    category: 'all',
    minPrice: 2000,
    maxPrice: 4000,
    sort: 'price-asc',
  });
  assert.ok(budgetResult.length > 0);
  assert.ok(budgetResult.every((p) => p.priceNpr >= 2000 && p.priceNpr <= 4000));
  for (let i = 1; i < budgetResult.length; i += 1) {
    assert.ok(budgetResult[i - 1].priceNpr <= budgetResult[i].priceNpr);
  }
});

test('filterAndSortProducts sorts by Price High to Low and Newest First', () => {
  const highToLow = filterAndSortProducts(PRODUCTS, {
    query: '',
    category: 'all',
    minPrice: null,
    maxPrice: null,
    sort: 'price-desc',
  });
  for (let i = 1; i < highToLow.length; i += 1) {
    assert.ok(highToLow[i - 1].priceNpr >= highToLow[i].priceNpr);
  }

  const newest = filterAndSortProducts(PRODUCTS, {
    query: '',
    category: 'all',
    minPrice: null,
    maxPrice: null,
    sort: 'newest',
  });
  for (let i = 1; i < newest.length; i += 1) {
    assert.ok(
      new Date(newest[i - 1].createdAt).getTime() >=
        new Date(newest[i].createdAt).getTime()
    );
  }
});

test('cart operations track variants separately and compute Kathmandu free delivery threshold', () => {
  const kurta = PRODUCTS[0]; // NPR 8,450
  const jhumka = PRODUCTS[1]; // NPR 2,850

  let cart = addItemToCart([], jhumka, 'One Size', jhumka.colors[0].name, 1);
  assert.equal(cart.length, 1);

  // Under NPR 5,000 inside Kathmandu Valley incurs NPR 150 delivery fee
  const underTotals = calculateCartTotals(cart, 'kathmandu-valley');
  assert.equal(underTotals.subtotalNpr, 2850);
  assert.equal(underTotals.deliveryFeeNpr, 150);
  assert.equal(underTotals.totalNpr, 3000);
  assert.equal(underTotals.qualifiesForFreeDelivery, false);

  // Add same variant again -> increments quantity instead of duplicating row
  cart = addItemToCart(cart, jhumka, 'One Size', jhumka.colors[0].name, 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  // Now subtotal is NPR 5,700 -> qualifies for free delivery in Kathmandu Valley
  const freeTotals = calculateCartTotals(cart, 'kathmandu-valley');
  assert.equal(freeTotals.subtotalNpr, 5700);
  assert.equal(freeTotals.deliveryFeeNpr, 0);
  assert.equal(freeTotals.qualifiesForFreeDelivery, true);

  // Outside valley always applies NPR 250 courier fee
  const outsideTotals = calculateCartTotals(cart, 'outside-valley');
  assert.equal(outsideTotals.deliveryFeeNpr, 250);
  assert.equal(outsideTotals.totalNpr, 5950);

  // Adding different size of kurta creates separate entry
  cart = addItemToCart(cart, kurta, 'M', kurta.colors[0].name, 1);
  cart = addItemToCart(cart, kurta, 'L', kurta.colors[0].name, 1);
  assert.equal(cart.length, 3);

  // Updating quantity to 0 removes the item
  cart = updateCartItemQuantity(cart, cart[0].key, 0);
  assert.equal(cart.length, 2);

  cart = removeCartItem(cart, cart[0].key);
  assert.equal(cart.length, 1);
});

test('checkout and contact validators reject invalid inputs and accept valid Nepali details', () => {
  const emptyCheckoutErrors = validateCheckoutForm({
    fullName: '',
    phone: '123',
    email: 'not-an-email',
    deliveryZone: 'kathmandu-valley',
    city: '',
    address: '',
    paymentMethod: 'cod',
    notes: '',
  });
  assert.ok(emptyCheckoutErrors.fullName);
  assert.ok(emptyCheckoutErrors.phone);
  assert.ok(emptyCheckoutErrors.email);
  assert.ok(emptyCheckoutErrors.city);
  assert.ok(emptyCheckoutErrors.address);

  const validCheckoutErrors = validateCheckoutForm({
    fullName: 'Sita Adhikari',
    phone: '9841234567',
    email: 'sita@example.com',
    deliveryZone: 'kathmandu-valley',
    city: 'Lalitpur',
    address: 'Jhamsikhel Chowk, House 14',
    paymentMethod: 'cod',
    notes: 'Call before arrival',
  });
  assert.equal(Object.keys(validCheckoutErrors).length, 0);

  const invalidContact = validateContactForm({
    name: '',
    email: 'bad',
    phone: '',
    subject: 'Hi',
    message: 'Short',
  });
  assert.ok(invalidContact.name);
  assert.ok(invalidContact.email);
  assert.ok(invalidContact.subject);
  assert.ok(invalidContact.message);
});

test('readable URL parser and serializer round-trip store routes cleanly', () => {
  const shopRoute = parseRoute('/shop', '?category=jewellery&q=jhumka');
  assert.deepEqual(shopRoute, {
    page: 'shop',
    initialCategory: 'jewellery',
    initialQuery: 'jhumka',
  });
  assert.equal(routeToUrl(shopRoute), '/shop?category=jewellery&q=jhumka');

  const productRoute = parseRoute('/product/bhaktapur-antique-kundan-jhumkas');
  assert.deepEqual(productRoute, {
    page: 'product',
    slug: 'bhaktapur-antique-kundan-jhumkas',
  });
  assert.equal(routeToUrl(productRoute), '/product/bhaktapur-antique-kundan-jhumkas');

  const blogPostRoute = parseRoute('/blog/pairing-antique-gold-jhumkas-with-festive-silks');
  assert.deepEqual(blogPostRoute, {
    page: 'blog-post',
    slug: 'pairing-antique-gold-jhumkas-with-festive-silks',
  });
});
