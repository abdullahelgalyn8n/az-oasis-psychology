import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSubtotal,
  applyDiscount,
  calculateOrderSummary,
  filterProducts,
  formatCurrency
} from './shop.ts';
import { CartItem, Product } from '../types/index.ts';

const dummyProducts: Product[] = [
  {
    id: '1',
    title: 'A Beginner Crash Course Guide',
    price: 9.0,
    category: 'Books',
    image: '/assets/images/book-python.png',
    description: 'A comprehensive crash course guide.'
  },
  {
    id: '2',
    title: 'A Magic School for Girls',
    price: 9.5,
    category: 'Cookware',
    image: '/assets/images/book-magic.png',
    description: 'Fantasy novel for young minds.'
  },
  {
    id: '3',
    title: 'Sensory Therapy Tool',
    price: 35.0,
    category: 'Accessories',
    image: '/assets/images/book-amazon.png',
    description: 'Therapeutic item.'
  }
];

test('calculateSubtotal sums up correctly', () => {
  const cart: CartItem[] = [
    { product: dummyProducts[0], quantity: 2 }, // 9.00 * 2 = 18.00
    { product: dummyProducts[1], quantity: 1 }  // 9.50 * 1 = 9.50
  ];
  const subtotal = calculateSubtotal(cart);
  assert.equal(subtotal, 27.5);
});

test('applyDiscount applies 10% on OASIS10', () => {
  const result = applyDiscount(100, 'OASIS10');
  assert.equal(result.isValid, true);
  assert.equal(result.discountAmount, 10.0);
});

test('applyDiscount returns invalid for unknown coupon', () => {
  const result = applyDiscount(100, 'RANDOM');
  assert.equal(result.isValid, false);
  assert.equal(result.discountAmount, 0);
});

test('calculateOrderSummary computes total after discount', () => {
  const cart: CartItem[] = [
    { product: dummyProducts[0], quantity: 2 } // 18.00
  ];
  const summary = calculateOrderSummary(cart, 'OASIS10');
  assert.equal(summary.subtotal, 18.0);
  assert.equal(summary.discountAmount, 1.8);
  assert.equal(summary.total, 16.2);
  assert.equal(summary.itemCount, 2);
  assert.equal(summary.couponValid, true);
});

test('filterProducts filters by category and query', () => {
  const filtered = filterProducts(dummyProducts, 'Accessories', '');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, '3');

  const searched = filterProducts(dummyProducts, 'all', 'Magic');
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, '2');
});

test('formatCurrency formats to 2 decimal places with $ symbol', () => {
  assert.equal(formatCurrency(9.5), '$9.50');
  assert.equal(formatCurrency(20), '$20.00');
});
