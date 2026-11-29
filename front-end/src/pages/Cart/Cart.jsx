import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/StoreContext'; 
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const context = useContext(StoreContext);

  // Safety Check: If the context itself is missing entirely, catch it gracefully
  if (!context) {
    return <div style={{padding: "20px", color: "red"}}>Error: Cart must be wrapped inside a StoreContextProvider</div>;
  }

  // FIX: Destructured context properly, extracted getTotalCartAmount, and removed the broken hyphenated variable
  const { cartItems = {}, food_list = [], removeFromCart, getTotalCartAmount } = context;
  const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-titles">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr/>
        {food_list.map((item) => {
          if (cartItems[item?._id] > 0) {
            return (
              <div key={item._id} className='cart-items-title cart-items-items'>
                <img src={item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{cartItems[item._id]}</p>
                <p>${item.price * cartItems[item._id]}</p>
                <p onClick={() => removeFromCart(item._id)} style={{ cursor: 'pointer' }}>x</p>
              </div>
            );
          }
          return null; 
        })}
      </div>

      <div className="cart-buttom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              {/* FIX: Now safely calls the extracted function. If it doesn't exist yet, defaults to 0 */}
              <p>${getTotalCartAmount ? getTotalCartAmount() : 0}</p>
            </div>
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount && getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              {/* FIX: Displays calculated dynamic total safely */}
              <b>${getTotalCartAmount ? (getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2) : 0}</b>
            </div>
          </div>
          <button onClick={()=>navigate('/order')}>PROCEED TO PAYMENT</button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text" placeholder='promo code' />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;