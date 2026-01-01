import ProductCard from "../components/ProductCard";
import "./Home.css";

function Home({
  products,
  loading,
  error,
  addToCart,
}) {

  return (
    <div className="home-page">
      <h3 className="page-title">Product Listing</h3>
      {loading && <p className="status-message loading">Loading...</p>}
      {error && <p className="status-message error">Error: {error}</p>}
      <div className="product-list-container">
        {!loading && !error && (
          <ProductCard products={products} addToCart={addToCart} />
        )}
      </div>
    </div>
  );
}

export default Home;
