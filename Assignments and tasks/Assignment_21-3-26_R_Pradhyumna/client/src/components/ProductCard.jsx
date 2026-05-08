const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">{product.image}</div>
      <h4 style={{ margin: "10px 0 5px" }}>{product.name}</h4>
      <small style={{ color: "#666" }}>{product.category}</small>
      <div className="product-price">${product.price.toFixed(2)}</div>
    </div>
  );
};

export default ProductCard;
