const EMOJI = { Indoor: '🪴', Succulent: '🌵', Herb: '🌿' };

export default function PlantImage({ plant, small }) {
  // later you can put real photos in frontend/public/plants/ and set image_url to '/plants/aloe.jpg'
  const hasRealImage = plant.image_url && !plant.image_url.includes('placehold.co');
  const size = small ? 'tile small' : 'tile';

  if (hasRealImage) {
    return <img className={size} src={plant.image_url} alt={plant.name} />;
  }
  return (
    <div className={`${size} tile-${(plant.category || 'Indoor').toLowerCase()}`}>
      <span>{EMOJI[plant.category] || '🪴'}</span>
    </div>
  );
}