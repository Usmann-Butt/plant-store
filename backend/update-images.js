import pool from './db.js';

// plant name -> file name in frontend/public/plants/
const images = {
  'Aloe Vera': '',
  'Snake Plant': 'snake-plant.jpg',
  'Money Plant': 'money-plant.jpg',
  'Spider Plant': 'spider-plant.jpg',
  'Peace Lily': 'peace-lily.jpg',
  'Areca Palm': 'areca-palm.jpg',
  'Boston Fern': 'boston-fern.jpg',
  'Jade Plant': 'jade-plant.jpg',
  'Basil': 'basil.jpg',
  'Rosemary': 'rosemary.jpg',
  'Bunny Ear Cactus': 'bunny-ear-cactus.jpg',
  'Mint': 'mint.jpg',
};

for (const name in images) {
  await pool.query('UPDATE plants SET image_url = $1 WHERE name = $2', [`/plants/${images[name]}`, name]);
}

console.log('Images updated!');
await pool.end();