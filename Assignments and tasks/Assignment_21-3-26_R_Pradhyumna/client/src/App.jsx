import { useMemo, useState } from "react";
import "./App.css";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";
import productsData from "./data/products.json";

const App = () => {
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");

  // Derive unique categories from the JSON data
  const categories = useMemo(() => {
    return [...new Set(productsData.map((p) => p.category))];
  }, []);

  // Filter and sort logic
  const displayedProducts = useMemo(() => {
    let filtered = [...productsData];

    // Apply Category Filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Apply Price Sort
    if (sortOrder === "asc") filtered.sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") filtered.sort((a, b) => b.price - a.price);

    return filtered;
  }, [selectedCategory, sortOrder]);

  return (
    <div className="app-container">
      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      <main className="main-content">
        <h2>Our Products</h2>
        <div className="product-grid">
          {displayedProducts.length > 0 ? (
            displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products found for this category.</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
