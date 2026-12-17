import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { showToast } from '../store/toastSlice';
import PlantImage from './PlantImage';
import Level from './Level';

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();

  function handleAdd() {
    dispatch(addToCart(plant));
    dispatch(showToast(`${plant.name} added to cart`));
  }

  return (
    <div className="card">
      <Link to={`/plant/${plant.id}`}>
        <PlantImage plant={plant} />
      </Link>

      <div className="card-body">
        <p className="category">{plant.category}</p>
        <h3>{plant.name}</h3>

        <Level label="Water" type="water" level={plant.water} />
        <Level label="Sun" type="sun" level={plant.sunlight} />

        <div className="badges">
          {plant.perfect && <span className="badge match">⭐ Perfect match</span>}
          {plant.pet_safe && <span className="badge">🐾 Pet safe</span>}
          {plant.stock > 0 && plant.stock <= 5 && <span className="badge low">Only {plant.stock} left</span>}
        </div>

        <div className="card-footer">
          <span className="price">Rs {plant.price}</span>
          <button className="btn small" disabled={plant.stock === 0} onClick={handleAdd}>
            {plant.stock === 0 ? 'Sold out' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
}