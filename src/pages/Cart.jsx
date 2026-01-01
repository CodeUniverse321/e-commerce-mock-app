import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart({ cart, clearCart, removeFromCart, updateQuantity }) {
    const navigate = useNavigate();
    const handleCheckout = () => {
        navigate("/checkout", {state: { cart }});
    };

  // ✅ Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image}
                alt={item.title}
                className="cart-item-image"
              />

              <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p>Price: ¢{item.price.toFixed(2)}</p>

                {/* Quantity Controls */}
                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, Math.max(item.quantity - 1, 1))
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* ✅ Cart Summary Section */}
          <div className="cart-summary">
            <h3>Total: ¢{total.toFixed(2)}</h3>
            <button onClick={handleCheckout} className="checkout-btn">Proceed to Checkout</button>
          </div>
          <div className="clear-cart">
            <button onClick={() => clearCart()} className="clear-cart-btn">Clear Cart</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
