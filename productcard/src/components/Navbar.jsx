import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import "./Navbar.css";

export default function Navbar({ cart, onUpdateCart, onRemoveItem, onClearCart, onProductsClick }) {
  const [showCart, setShowCart] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false); // 🎉

  const totalPrice = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const total = totalPrice * (1 - discount);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleQuantityChange = (itemId, delta) => {
    const item = cart.find((i) => i.id === itemId);
    if (!item) return;
    const newQty = item.quantity + delta;
    if (newQty <= 0) onRemoveItem(itemId);
    else onUpdateCart(itemId, newQty);
  };

  const applyCoupon = () => {
    if (couponCode.trim().toLowerCase() === "akash50") {
      setDiscount(0.5);
      setShowConfetti(true); // 🎉 Show confetti
      setTimeout(() => setShowConfetti(false), 5000); // Stop after 5s
    } else {
      setDiscount(0);
      alert("❌ Invalid coupon code.");
    }
  };

  const handleGenerateBill = () => {
    alert(`🧾 Your total bill is: $${total.toFixed(2)}`);
    onClearCart();
    setCouponCode("");
    setDiscount(0);
    setShowCart(false);
  };

  return (
    <nav className="navbar">
      {/* Show Confetti on top of everything */}
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} />}

      <div className="navbar-logo">HomeStyle 🛋️</div>
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li>
          <a href="#products" onClick={(e) => { e.preventDefault(); onProductsClick && onProductsClick(); }}>
            Products
          </a>
        </li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="navbar-cart-wrapper">
        <div className="navbar-cart" onClick={() => setShowCart(true)}>
          🛒 Cart <span className="cart-count">({totalItems})</span>
        </div>
      </div>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowCart(false)}>✖</button>
            <h4>Your Cart</h4>

            {cart.length === 0 ? (
              <p className="empty-cart">Cart is empty</p>
            ) : (
              <>
                <ul className="cart-items">
                  {cart.map((item) => (
                    <li key={item.id} className="cart-item">
                      <div className="item-info">
                        <span>{item.name}</span>
                        <span>${item.price.toFixed(2)}</span>
                      </div>
                      <div className="quantity-controls">
                        <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="coupon-section">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="coupon-input"
                  />
                  <button onClick={applyCoupon} className="apply-coupon-btn">Apply</button>
                </div>

                <hr />
                <p className="cart-total"><strong>Total:</strong> ${total.toFixed(2)}</p>
                <button className="generate-bill-btn" onClick={handleGenerateBill}>
                  🧾 Generate Bill
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
