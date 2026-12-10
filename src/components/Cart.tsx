'use client';
import { useCartStore } from '../store/cartStore';
import Link from 'next/link';

export default function Cart() {
  const { items, removeItem, totalPrice } = useCartStore();
  const totalItemsCount = items.reduce((acc: number, item: any) => acc + item.quantity, 0);

  const textStyle: React.CSSProperties = {
    fontSize: '14px',
    textTransform: 'lowercase',
    fontFamily: 'inherit'
  };

  return (
    <div style={{
      width: '120px', 
      zIndex: 1000,
      fontWeight: 800,
      ...textStyle
    }}>
      <div className="qr-desktop-only" style={{ width: '100%', marginBottom: '15px' }}>
        <img src="/qr-code.svg" alt="QR" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </div>

      <div style={{ marginBottom: '10px' }}>
        корзина [{totalItemsCount}]
      </div>

      {items.length === 0 ? (
        <div style={{ fontWeight: 500 }}>пусто...</div>
      ) : (
        <>
          {items.map((item: any, i: number) => (
            <div key={`${item.id}-${item.size}-${i}`} className="cart-item">
              <span className="cart-item-name">{item.name}</span>
              <button
                type="button"
                aria-label={`Удалить ${item.name}, размер ${item.size}`}
                onClick={() => removeItem(item.id, item.size)}
              >
                [×]
              </button>
              <div className="cart-item-variant">
                <span>[{item.size}]</span> x{item.quantity}
              </div>
            </div>
          ))}
          <div style={{ marginTop: '20px' }}>
            итого:<br/>{totalPrice()} руб
          </div>
          <Link href="/checkout" style={{ display: 'block', marginTop: '10px', textDecoration: 'none', color: '#000', fontWeight: 800 }}>
            [заказать] 📦
          </Link>
        </>
      )}
    </div>
  );
}
