import { useState } from 'react';
import type { Product } from '../types';
import { useCartStore } from '../store/cartStore';

export default function HomeQuickAdd({ product }: { product: Product }) {
  const [size, setSize] = useState('');
  const [colour, setColour] = useState('');
  const [error, setError] = useState('');
  const addItem = useCartStore((state) => state.addItem);
  const sizes = product.product_sizes?.filter((variant) => variant.stock > 0) ?? [];
  const colours = product.colors;
  const selectedColour = colours.length === 1 ? colours[0].name : colour;
  if (!sizes.length || !colours.length) return null;

  return (
    <form className="ll-home-quick-add" aria-label={`Quick add ${product.name}`} onSubmit={(event) => {
      event.preventDefault();
      if (!size || !selectedColour) return;
      setError(addItem(product, size, selectedColour) ? '' : 'This option is no longer available.');
    }}>
      <select aria-label={`Size for ${product.name}`} value={size} required onChange={(event) => { setSize(event.target.value); setError(''); }}>
        <option value="">Select size</option>
        {sizes.map((variant) => <option key={variant.id} value={variant.size}>{variant.size}</option>)}
      </select>
      {colours.length > 1 && (
        <select aria-label={`Colour for ${product.name}`} value={colour} required onChange={(event) => { setColour(event.target.value); setError(''); }}>
          <option value="">Select colour</option>
          {colours.map((option) => <option key={option.name} value={option.name}>{option.name}</option>)}
        </select>
      )}
      <button type="submit">Add to cart</button>
      {error && <small role="status">{error}</small>}
    </form>
  );
}
