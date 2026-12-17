import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const items = useSelector((state) => state.cart.items);
  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🌿 Leafy</Link>
      <div className="nav-links">
        <NavLink to="/" end>Shop</NavLink>
        <NavLink to="/find-my-plant">Find My Plant</NavLink>
        <Link to="/cart" className="cart-pill">
          Cart <span className="count">{count}</span>
        </Link>
      </div>
    </nav>
  );
}