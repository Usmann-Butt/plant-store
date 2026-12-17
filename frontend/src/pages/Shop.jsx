import { useState, useEffect } from 'react';
import { getPlants } from '../api';
import PlantCard from '../components/PlantCard';

export default function Shop() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    sunlight: '',
    water: '',
    pet_safe: '',
    sort: '',
  });

  // runs every time the filters change
  useEffect(() => {
    setLoading(true);
    setError('');
    getPlants(filters)
      .then((data) => setPlants(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? (checked ? 'true' : '') : value;
    setFilters({ ...filters, [name]: newValue });
  }

  return (
    <div>
      <section className="hero">
        <h1>Plants that fit your life</h1>
        <p>Turn your space into a greener, happier place.</p>
      </section>

      <div className="filters">
        <input name="search" placeholder="Search plants..." value={filters.search} onChange={handleChange} />

        <select name="category" value={filters.category} onChange={handleChange}>
          <option value="">All types</option>
          <option value="Indoor">Indoor</option>
          <option value="Succulent">Succulent</option>
          <option value="Herb">Herb</option>
        </select>

        <select name="sunlight" value={filters.sunlight} onChange={handleChange}>
          <option value="">Any sunlight</option>
          <option value="Low">Low sun</option>
          <option value="Medium">Medium sun</option>
          <option value="High">High sun</option>
        </select>

        <select name="water" value={filters.water} onChange={handleChange}>
          <option value="">Any watering</option>
          <option value="Low">Low water</option>
          <option value="Medium">Medium water</option>
          <option value="High">High water</option>
        </select>

        <select name="sort" value={filters.sort} onChange={handleChange}>
          <option value="">Sort by</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </select>

        <label className="check">
          <input type="checkbox" name="pet_safe" checked={filters.pet_safe === 'true'} onChange={handleChange} />
          Pet safe 🐾
        </label>
      </div>

      {/* grey shimmer cards while the first load is happening */}
      {loading && plants.length === 0 && (
        <div className="grid">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div className="skeleton-card" key={n}>
              <div className="sk-img"></div>
              <div className="sk-line"></div>
              <div className="sk-line short"></div>
            </div>
          ))}
        </div>
      )}

      {error && <p className="message error">{error}</p>}
      {!loading && !error && plants.length === 0 && <p className="message">No plants match your filters.</p>}

      <div className="grid">
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>
    </div>
  );
}