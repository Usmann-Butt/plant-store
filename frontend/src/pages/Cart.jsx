import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, changeQuantity } from '../store/cartSlice';
import { FREE_DELIVERY_FROM, getDelivery } from '../delivery';
import PlantImage from '../components/PlantImage';

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = getDelivery(subtotal);
  const total = subtotal + delivery;

  const remaining = FREE_DELIVERY_FROM - subtotal;
  const percent = Math.min(100, (subtotal / FREE_DELIVERY_FROM) * 100);

  if (items.length === 0) {
    return (
      <div className="empty">
        <h2>Your cart is empty</h2>
        <p>Find a plant you love and add it here.</p>
        <Link to="/" className="btn">Browse plants</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Your Cart</h1>

      <div className="cart-layout">
        <div className="cart-list">
          <div className="delivery-bar">
            <p>{remaining > 0 ? `Add Rs ${remaining} more for free delivery 🚚` : 'You get free delivery! 🎉'}</p>
            <div className="bar">
              <div className="bar-fill" style={{ width: `${percent}%` }}></div>
            </div>
          </div>

          {items.map((item) => (
            <div className="cart-row" key={item.id}>
              <PlantImage plant={item} small />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>Rs {item.price}</p>
              </div>

              <div className="qty">
                <button onClick={() => dispatch(changeQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(changeQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
              </div>

              <p className="line-total">Rs {item.price * item.quantity}</p>
              <button className="remove" onClick={() => dispatch(removeFromCart(item.id))}>✕</button>
            </div>
          ))}
        </div>

        <div className="summary">
          <h3>Order summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>Rs {subtotal}</span></div>
          <div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'Free' : `Rs ${delivery}`}</span></div>
          <div className="summary-row total"><span>Total</span><span>Rs {total}</span></div>
          <Link to="/checkout" className="btn full">Go to checkout</Link>
        </div>
      </div>
    </div>
  );
}