import { CartItem, Product } from '../types';

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function applyDiscount(subtotal: number, couponCode: string): { discountAmount: number; isValid: boolean } {
  const code = couponCode.trim().toUpperCase();
  if (code === 'OASIS10') {
    return { discountAmount: Number((subtotal * 0.1).toFixed(2)), isValid: true };
  }
  if (code === 'WELLNESS20') {
    return { discountAmount: Number((subtotal * 0.2).toFixed(2)), isValid: true };
  }
  return { discountAmount: 0, isValid: false };
}

export function calculateOrderSummary(items: CartItem[], couponCode: string = '') {
  const subtotal = calculateSubtotal(items);
  const { discountAmount, isValid } = applyDiscount(subtotal, couponCode);
  const total = Math.max(0, Number((subtotal - discountAmount).toFixed(2)));
  return {
    subtotal: Number(subtotal.toFixed(2)),
    discountAmount,
    total,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    couponValid: isValid
  };
}

export function filterProducts(
  products: Product[],
  category: string,
  searchQuery: string,
  sortBy: string = 'default'
): Product[] {
  let filtered = [...products];

  if (category && category.toLowerCase() !== 'all' && category.toLowerCase() !== 'uncategorized') {
    filtered = filtered.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.author && p.author.toLowerCase().includes(q))
    );
  }

  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  return filtered;
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
