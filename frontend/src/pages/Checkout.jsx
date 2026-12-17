import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { placeOrder } from '../api';
import { clearCart } from '../store/cartSlice';
import { showToast } from '../store/toastSlice';
import { getDelivery } from '../delivery';

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const [form, setForm] = useState({ customer_name: '', phone: '', address: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [orderId, setOrderId] = useState(null);

const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
const delivery = getDelivery(subtotal);
const total = subtotal + delivery;
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const found = {};
    if (form.customer_name.trim().length < 3) found.customer_name = 'Please enter your full name';
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone)) found.phone = 'Enter a valid phone number';
    if (form.address.trim().length < 8) found.address = 'Please enter your full address';
    return found;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return; // stop if there are errors

    setSubmitting(true);
    setServerError('');

    try {
      const data = await placeOrder({
        ...form,
        items: items.map((item) => ({ plant_id: item.id, quantity: item.quantity })),
      });
      setOrderId(data.order_id);
      dispatch(clearCart());
      dispatch(showToast('Order placed!'));
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // success screen
  if (orderId) {
    return (
      <div className="empty">
        <h2>Thank you! 🌿</h2>
        <p>Your order <strong>#{orderId}</strong> has been placed. We will contact you soon.</p>
        <Link to="/" className="btn">Continue shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty">
        <h2>Nothing to checkout</h2>
        <Link to="/" className="btn">Browse plants</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Checkout</h1>

      <div className="cart-layout">
        <form className="form-card" onSubmit={handleSubmit}>
          <label>
            Full name
            <input name="customer_name" value={form.customer_name} onChange={handleChange} />
            {errors.customer_name && <span className="field-error">{errors.customer_name}</span>}
          </label>

          <label>
            Phone number
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="03001234567" />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </label>

          <label>
            Delivery address
            <textarea name="address" rows="3" value={form.address} onChange={handleChange} />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </label>

          {serverError && <p className="message error">{serverError}</p>}

          <button className="btn full" type="submit" disabled={submitting}>
            {submitting ? 'Placing order...' : `Place order • Rs ${total}`}
          </button>
        </form>

        <div className="summary">
          <h3>Your plants</h3>
          {items.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>Rs {item.price * item.quantity}</span>
            </div>
          ))}
          <div className="summary-row">
  <span>Delivery</span>
  <span>{delivery === 0 ? 'Free' : `Rs ${delivery}`}</span>
</div>
          <div className="summary-row total"><span>Total</span><span>Rs {total}</span></div>
        </div>
      </div>
    </div>
  );
}