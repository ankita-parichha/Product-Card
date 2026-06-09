import React from "react";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 5000,
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
    }
  ];

  return (
    <div className="container">
      <h1>🛒 Product Store</h1>

      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              className="product-img"
            />

            <h2>{product.name}</h2>
            <p>₹ {product.price}</p>

            <button onClick={() => alert(`You selected ${product.name}`)}>
  Buy Now
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;