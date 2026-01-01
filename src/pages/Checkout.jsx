import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout({ cart, onConfirmPurchase }) {
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty. Add some items first!</p>
      ) : (
        <>
          <div className="checkout-items">
            {cart.map((item) => (
              <div key={item.id} className="checkout-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="checkout-image"
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.quantity} × ¢{item.price.toFixed(2)} ={" "}
                    <strong>¢{(item.price * item.quantity).toFixed(2)}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-summary">
            <h3>Total: ¢{total.toFixed(2)}</h3>
            <div className="checkout-actions">
              <button
                className="checkout-btn"
                onClick={() => {
                  handleCheckout();
                  onConfirmPurchase();
                }}
              >
                Place Order
              </button>
              <button onClick={() => navigate("/")} className="back-btn">
                Continue Shopping
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Checkout;
