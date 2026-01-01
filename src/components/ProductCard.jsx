import "./ProductCard.css";

function ProductCard({ products, addToCart }) {
  return (
    <div className="product-card-container">
      {products.map((product) => {
        return (
          <div key={product.id} className="product-card">
            <div className="card-image-container">
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
            </div>
            <div className="card-content">
              <h3 className="product-name">{product.title}</h3>
              <p className="product-category">{product.category}</p>
              <div className="card-footer">
                <span className="product-price">
                  ¢{product.price.toFixed(2)}
                </span>
                <button onClick={() => addToCart(product)} className="add-to-cart-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProductCard;
