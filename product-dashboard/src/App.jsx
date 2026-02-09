import { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 }
  ];

  const [cart, setCart] = useState([]);

  const toggleCart = (product) => {
    if (cart.includes(product.id)) {
      setCart(cart.filter((id) => id !== product.id));
    } else {
      setCart([...cart, product.id]);
    }
  };

  const total = products
    .filter((p) => cart.includes(p.id))
    .reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="container">
      <h2>🛒 Dynamic Product Dashboard</h2>

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price (₹)</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>
                <button onClick={() => toggleCart(product)}>
                  {cart.includes(product.id)
                    ? "Remove from Cart"
                    : "Add to Cart"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="total">Total: ₹{total}</h3>
    </div>
  );
}

export default App;
