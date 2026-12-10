import { RING_SHOP_URL } from '@/lib/ring';

export default function RingBuyLink() {
  return (
    <a href={RING_SHOP_URL} style={{ fontWeight: 800, fontSize: '14px', color: '#000' }}>
      [ купить ]
    </a>
  );
}
