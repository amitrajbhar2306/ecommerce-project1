 import { useEffect, useState } from "react";
import axios from "axios";

export default function CartPage() {

  const [cartItems, setCartItems] = useState([]);

  const [total, setTotal] = useState(0);

 
  useEffect(() => {
    fetchCartItems();
  }, []);

  // Fetch cart items
  const fetchCartItems = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/api/cart"
      );

      setCartItems(res.data);

      calculateTotal(res.data);

    } catch (err) {
      console.error(err);
    }
  };

 
  const calculateTotal = (items) => {

    let totalPrice = 0;

    items.forEach((item) => {
      totalPrice += item.price;
    });

    setTotal(totalPrice);
  };

 
  const removeItem = async (id) => {

    try {

      await axios.delete(
        `http://localhost:8080/api/cart/${id}`
      );

   
      const updatedItems =
        cartItems.filter(
          (item) => item.id !== id
        );

      setCartItems(updatedItems);

      calculateTotal(updatedItems);

      alert("Item Removed");

    } catch (err) {
      console.error(err);
    }
  };

  return (

    <div className="cart-page">

      <h1 className="main-title">
        User cart and previous order:
      </h1>

      <div className="account-section">

        <h2>My Cart</h2>

        <hr />

        <div className="cart-section">

          {cartItems.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              <div className="left-section">

                <img
                  src={item.imageUrl}
                  alt={item.productName}
                />

                <div>

                  <h3>
                    {item.productName}
                  </h3>

                  <p>
                    ₹ {item.price}
                  </p>

                </div>

              </div>

 
              <div className="cart-buttons">

                <button
                  onClick={() =>
                    removeItem(item.id)
                  }
                >
                  Remove
                </button>
 
                <button>
                  Save for Later
                </button>

              </div>

            </div>
          ))}

        </div>

        <hr />

        <div className="bottom-section">

          <h2>
            Total: ₹ {total}
          </h2>

          <button className="checkout-btn">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>
  );
}