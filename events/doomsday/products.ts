import type { Product, SizeOption } from '../../src/types';

export const assetPath = '/events/doomsday/assets';
export const sizes: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const eventPrice = 749;
export const eventOriginalPrice = 1299;

interface EventProductConfig {
  code: string;
  name: string;
  prefix: string;
  color: { name: string; hex: string };
  stock: Partial<Record<SizeOption, number>> | null;
}

// Copy one row to add a product. Each SKU must be unique.
// The prefix must match both image filenames, e.g. loki-back.webp and loki-front.webp.
// Use 0 for an out-of-stock size and null when stock counts are pending.
const products: EventProductConfig[] = [
  { code: 'LL-001', name: 'Doom', prefix: 'doom-1', color: { name: 'Black', hex: '#111111' }, stock: { XS: 30, S: 30, M: 30, L: 30, XL: 30, XXL: 30 } },
  { code: 'LL-002', name: 'Dr.Victor Von Doom', prefix: 'doom-2', color: { name: 'Black', hex: '#111111' }, stock: { XS: 30, S: 30, M: 30, L: 30, XL: 30, XXL: 30 } },
  { code: 'LL-003', name: 'Reign of Doom', prefix: 'doom-3', color: { name: 'Green', hex: '#245c36' }, stock: { XS: 30, S: 30, M: 30, L: 30, XL: 30, XXL: 30 } },
  { code: 'LL-004', name: 'Loki', prefix: 'loki', color: { name: 'Green', hex: '#245c36' }, stock: { XS: 30, S: 30, M: 30, L: 30, XL: 30, XXL: 30 } },
  { code: 'LL-005', name: 'Thor', prefix: 'thor', color: { name: 'Black', hex: '#111111' }, stock: { XS: 30, S: 30, M: 30, L: 30, XL: 30, XXL: 30 } },
];

export const placeholders = Array.from({ length: 6 }, (_, index) => {
  const number = index + 3;

  return {
    code: `LL-${String(number).padStart(3, '0')}`,
    name: `Design ${String(number).padStart(2, '0')}`,
    price: eventPrice,
    originalPrice: eventOriginalPrice,
  };
}).filter(({ code }) => !products.some((product) => product.code === code));

export const stockConfigured = products.every(({ stock }) => stock !== null);

export const eventProducts: Product[] = products.map(
  ({ code, name, prefix, color, stock }) => {
    const id = `event-${code.toLowerCase()}`;

    return {
      id,
      code,
      name,
      price: eventPrice,
      original_price: eventOriginalPrice,
      description: '',
      category_id: null,
      brand: 'Lord Look',
      tags: [],
      colors: [color],
      keywords: [],
      is_trending: false,
      is_featured: false,
      is_active: true,
      rating_avg: 0,
      rating_count: 0,
      created_at: '',
      updated_at: '',
      product_images: ['back', 'front'].map((side, index) => ({
        id: `${code}-${side}`,
        product_id: id,
        url: `${assetPath}/${prefix}-${side}.webp`,
        alt: `${name} T-shirt, ${side} view`,
        sort_order: index,
      })),
      product_sizes: sizes.map((size) => ({
        id: `${code}-${size}`,
        product_id: id,
        size,
        stock: stock?.[size] ?? (stock === null && import.meta.env.DEV ? 3 : 0),
      })),
    };
  },
);