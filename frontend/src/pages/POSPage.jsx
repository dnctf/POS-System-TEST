import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';
import '../styles/POSPage.css';

export default function POSPage() {
  const { cart, addToCart, removeFromCart, clearCart, calculateCartTotals } = usePOS();
  const [products, setProducts] = useState([]); // Will be fetched from API
  const totals = calculateCartTotals();

  const handleCheckout = () => {
    // Handle checkout logic
    console.log('Checkout:', cart, totals);
  };

  return (
    <div className="pos-container">
      <div className="pos-products">
        <h2>Produk</h2>
        <div className="products-grid">
          {/* Products will be displayed here */}
        </div>
      </div>

      <div className="pos-sidebar">
        <h2>Keranjang</h2>
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="empty-cart">Keranjang kosong</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <h4>{item.product.name}</h4>
                <p>Qty: {item.quantity} x Rp{item.product.sellingPrice}</p>
                <button onClick={() => removeFromCart(item.product.id)}>Hapus</button>
              </div>
            ))
          )}
        </div>

        <div className="cart-summary">
          <p>
            <strong>Subtotal:</strong> Rp{totals.subtotal.toLocaleString('id-ID')}
          </p>
          <p>
            <strong>Total Item:</strong> {totals.itemCount}
          </p>
        </div>

        <div className="cart-actions">
          <button onClick={handleCheckout} disabled={cart.length === 0}>
            Checkout
          </button>
          <button onClick={clearCart} className="btn-secondary">
            Bersihkan
          </button>
        </div>
      </div>
    </div>
  );
}
