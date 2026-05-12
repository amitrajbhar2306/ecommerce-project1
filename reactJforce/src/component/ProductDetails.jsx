 import { useEffect, useState } from "react";
import axios from "axios";
import {
  useParams,
  useNavigate
} from "react-router-dom";

export default function ProductDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

 
  const fetchProduct = async () => {

    try {

      const res = await axios.get(
        `http://localhost:8080/api/products/${id}`
      );

      setProduct(res.data);

    } catch (err) {
      console.error(err);
    }
  };

 
  const addToCart = async () => {

    try {

      await axios.post(
        "http://localhost:8080/api/cart",
        {
          productId: product.id
        }
      );

      alert("Product Added To Cart");

    } catch (err) {

      console.error(err);

      alert("Failed To Add Cart");
    }
  };

  const buyNow = () => {

    navigate(`/buy/${product.id}`);
  };


  if (!product) {
    return <h1>Loading...</h1>;
  }

  return (

    <div className="details-container">

      <h1 className="page-title">
        Item description and buy option:
      </h1>

      <div className="top-section">

        <div className="image-section">

          <img
            src={product.imageUrl}
            alt={product.name}
          />

        </div>
 
        <div className="info-section">

          <h2>{product.name}</h2>

          <p className="short-description">
            {product.description}
          </p>

          <h3 className="price">
            ₹ {product.price}
          </h3>
 
          <div className="button-group">

  
            <button
              className="cart-btn"
              onClick={addToCart}
            >
              Add to Cart
            </button>
 
            <button
              className="buy-btn"
              onClick={buyNow}
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

      <hr />
 
      <div className="description-section">

        <h2>Product Description</h2>

        <p>
          This section provides a detailed
          description of the product,
          including its features,
          specifications and other
          relevant information.
        </p>

      </div>

    </div>
  );
}