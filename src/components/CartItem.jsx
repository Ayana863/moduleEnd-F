import React from "react";
import { useDispatch } from "react-redux";
import { removeFromCart } from "../redux/slices/cartSlice";


function CartItem  ({ item })  {

  const dispatch = useDispatch()

  const removeItem = () => {
    dispatch(removeFromCart(item._id))
  }

  return (
    <div className="cart-item">

      <img src={item.image} alt={item.name} width="80" />

      <div>
        <h4>{item.name}</h4>
        <p>Price: ${item.price}</p>
      </div>

      <button onClick={removeItem}>
        Remove
      </button>

    </div>
  )
}

export default CartItem