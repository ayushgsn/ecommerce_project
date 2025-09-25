import React from "react";

function Cart({ cart }) {
  return (
    <aside style={{ padding: "1rem", borderTop: "2px solid #000" }}>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => <p key={index}>{item.name}</p>)
      )}
    </aside>
  );
}

export default Cart;
