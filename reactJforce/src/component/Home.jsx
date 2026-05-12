import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../css/home.css";

export default function Home() {

  const [products, setProducts] = useState([]);
 
  useEffect(() => {
    fetchProducts();
  }, []);
 
  const fetchProducts = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/api/products"
      );

      setProducts(res.data);

    } catch (err) {
      console.error(err);
    }
  };
 
  const addToCart = async (productId) => {

    try {

      await axios.post(
        "http://localhost:8080/api/cart",
        {
          productId: productId
        }
      );

      alert("Product Added To Cart");

    } catch (err) {
      console.error(err);
      alert("Failed To Add Cart");
    }
  };

  return (

    <div className="home-container">
 
      <div className="top-line"></div>
 
      <h1 className="store-title">
        Welcome to Our Online Store
      </h1>
 
      <div className="search-box">

        <input
          type="text"
          placeholder="Search for products..."
        />
      </div>
 
      <div className="sale-banner">

        Big Sale! Up to 50% off on selected items!

      </div>

      <div className="category-container">

        <button>Electronics</button>

        <button>Clothing</button>

        <button>Home & Kitchen</button>

        <button>Sports</button>

      </div>

      <hr />
 
      <div className="product-container">

        {products.map((product) => (

          <Link
            to={`/product/${product.id}`}
            className="product-link"
            key={product.id}
          >

            <div className="product-card">
 
              <img
                src={product.imageUrl}
                alt={product.name}
              />
 
              <h3 className="product-name">
                {product.name}
              </h3>
 
              <p className="product-description">
                {product.description}
              </p>
 
              <h4 className="product-price">
                ₹ {product.price}
              </h4>
 
              <button
                onClick={(e) => {

          
                  e.preventDefault();

                  addToCart(product.id);
                }}
              >
                Add to Cart
              </button>

            </div>

          </Link>
        ))}

      </div>

      {/* Footer */}
      <div className="footer">

        © 2024 Online Store. All rights reserved.

      </div>

    </div>
  );
}