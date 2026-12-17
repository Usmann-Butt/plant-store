import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getPlant, getPlants } from '../api';
import { addToCart } from '../store/cartSlice';
import { showToast } from '../store/toastSlice';
import PlantImage from '../components/PlantImage';
import PlantCard from '../components/PlantCard';
import Level from '../components/Level';

export default function PlantDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [plant, setPlant] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // load the plant
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError('');
    getPlant(id)
      .then((data) => setPlant(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // after the plant loads, find 3 other plants from the same category
  useEffect(() => {
    if (!plant) return;
    getPlants({ category: plant.category })
      .then((data) => setRelated(data.filter((p) => p.id !== plant.id).slice(0, 3)))
      .catch(() => setRelated([]));
  }, [plant]);

  if (loading) return <p className="message">Loading plant... 🌱</p>;
  if (error) return <p className="message error">{error}</p>;

  function handleAdd() {
    dispatch(addToCart(plant));
    dispatch(showToast(`${plant.name} added to cart`));
  }

  return (
    <div>
      <Link to="/" className="back">← Back to shop</Link>

      <div className="details">
        <PlantImage plant={plant} />

        <div className="details-info">
          <p className="category">{plant.category}</p>
          <h1>{plant.name}</h1>
          <p className="desc">{plant.description}</p>

          <div className="care-box">
            <h3>Care guide</h3>
            <Level label="Water" type="water" level={plant.water} />
            <p className="care-note">{plant.water_info}</p>
            <Level label="Sun" type="sun" level={plant.sunlight} />
            <p className="care-note">{plant.sun_info}</p>
            <p className="care-note"><strong>Difficulty:</strong> {plant.difficulty}</p>
            <p className="care-note">
              <strong>Pets:</strong> {plant.pet_safe ? '🐾 Safe for pets' : 'Keep away from pets'}
            </p>
          </div>

          <div className="buy-row">
            <span className="price big">Rs {plant.price}</span>
            <button className="btn" disabled={plant.stock === 0} onClick={handleAdd}>
              {plant.stock === 0 ? 'Sold out' : 'Add to cart'}
            </button>
          </div>
          <p className="stock">{plant.stock} in stock</p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related">
          <h2>You may also like</h2>
          <div className="grid">
            {related.map((p) => (
              <PlantCard key={p.id} plant={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}