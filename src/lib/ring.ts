export const RING_SLUG = 'ring-heart';
export const RING_SHOP_URL = 'https://outlove-ring.com/';

// Saved carts created before the move contain the product ID but no slug.
export function isSavedRing(item: { id: string | number }) {
  return String(item.id) === '1';
}
