import { useState } from 'react'

function App() {
  const productsData = [
  { id: 1, name: "iPhone 15", price: 80000, category: "Electronics", description: "Latest Apple iPhone" },
  { id: 2, name: "Samsung Galaxy S23", price: 70000, category: "Electronics", description: "Flagship Samsung phone" },
  { id: 3, name: "Nike Shoes", price: 6000, category: "Fashion", description: "Comfortable running shoes" }
];
const [cart, setCart] = useState([]);
const addToCart = (product) => {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
  } else {
    setCart([...cart, { ...product, qty: 1 }]);
  }
};
const increaseQty = (id) => {
  setCart(
    cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    )
  );
};

const decreaseQty = (id) => {
  setCart(
    cart
      .map(item =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter(item => item.qty > 0)
  );
};

const removeFromCart = (id) => {
  setCart(cart.filter(item => item.id !== id));
};

const totalPrice = cart.reduce(
  (total, item) => total + item.price * item.qty,
  0
);
const [selectedProduct, setSelectedProduct] = useState(null);
const [showCart, setShowCart] = useState(false);  
const [showCheckout, setShowCheckout] = useState(false);
const [orderPlaced, setOrderPlaced] = useState(false);
const [formData, setFormData] = useState({
  name: '',
  email: '',
  address: ''
});
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
const placeOrder = () => {
  if (!formData.name || !formData.email || !formData.address) {
    alert("Please fill all fields");
    return;
  }

  setOrderPlaced(true);
  setCart([]);
  setShowCheckout(false);
};
return (
  <div>
    
    <button 
       data-testid="go-to-cart" onClick={() => {
      setShowCart(true);
      setShowCheckout(false);
      setOrderPlaced(false);
    }}>
      Go To Cart ({cart.length})
    </button>

    {orderPlaced ? (
      // ORDER SUCCESS
      <div>
        <h2 data-testid="order-success">
          Order Placed Successfully 🎉
        </h2>
        <p>Thank you for shopping with us!</p>
        <button data-testid="place-order" onClick={placeOrder}>
        Place Order
        </button>
        <button onClick={() => {
          setOrderPlaced(false);
          setShowCart(false);
        }}>
          Continue Shopping
        </button>
      </div>
    ) : showCheckout ? (
      // CHECKOUT PAGE
      <div>
        <h2>Checkout</h2>
          <input
          data-testid="name"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        /><br /><br />

        <input
          data-testid="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        /><br /><br />

        <textarea
          data-testid="address"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        /><br /><br />
        <button 
          data-testid="place-order" 
          onClick={placeOrder}>Place Order</button>
        <button onClick={() => setShowCheckout(false)}>Back to Cart</button>
      </div>
    ) : showCart ? (
      // CART PAGE
      <div>
        <h2>Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cart.map(item => (
            <div key={item.id}>
              <h4>{item.name}</h4>
              <p>₹{item.price} × {item.qty}</p>

              <button onClick={() => increaseQty(item.id)}>+</button>
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))
        )}

        <h3>Total: ₹{totalPrice}</h3>

        <button onClick={() => {
          setShowCheckout(true);
          setShowCart(false);
        }}>
          Proceed to Checkout
        </button>

        <button onClick={() => setShowCart(false)}>
          Back to Products
        </button>
      </div>
    ) : (
      // PRODUCT LISTING / DETAILS
      <>
        {selectedProduct ? (
          <div>
            <h3>{selectedProduct.name}</h3>
            <p>{selectedProduct.category}</p>
            <p>₹{selectedProduct.price}</p>
            <p>{selectedProduct.description}</p>
            <button 
              data-testid="add-to-cart" 
              onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
            <button onClick={() => setSelectedProduct(null)}>Back</button>
          </div>
        ) : (
          productsData.map(product => (
            <div key={product.id}>
              <h4
                style={{ cursor: 'pointer', color: 'blue' }}
                onClick={() => setSelectedProduct(product)}
              >
                {product.name}
              </h4>
              <p>₹{product.price}</p>
              
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))
        )}
      </>
    )}

  </div>
);
}

export default App
