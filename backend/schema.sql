DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS plants;

CREATE TABLE plants (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,        -- Indoor, Succulent, Herb
  price INTEGER NOT NULL,        -- in Rs
  image_url TEXT,
  description TEXT,
  water TEXT NOT NULL,           -- Low, Medium, High
  water_info TEXT,
  sunlight TEXT NOT NULL,        -- Low, Medium, High
  sun_info TEXT,
  difficulty TEXT NOT NULL,      -- Easy, Medium, Hard
  pet_safe BOOLEAN NOT NULL,
  stock INTEGER NOT NULL
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  total INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  plant_id INTEGER REFERENCES plants(id),
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL
);

INSERT INTO plants (name, category, price, image_url, description, water, water_info, sunlight, sun_info, difficulty, pet_safe, stock) VALUES
('Aloe Vera', 'Succulent', 600, 'https://placehold.co/400x300?text=Aloe+Vera', 'Soothing gel plant, great for skin and easy to grow.', 'Low', 'Every 2 weeks, let soil dry fully', 'High', 'Bright light, 6+ hours', 'Easy', false, 20),
('Snake Plant', 'Indoor', 900, 'https://placehold.co/400x300?text=Snake+Plant', 'Tough plant that survives almost anywhere.', 'Low', 'Every 2-3 weeks', 'Low', 'Works in dim corners', 'Easy', false, 15),
('Money Plant', 'Indoor', 450, 'https://placehold.co/400x300?text=Money+Plant', 'Fast-growing vine, can grow in water or soil.', 'Medium', 'Once a week', 'Low', 'Indirect light', 'Easy', false, 30),
('Spider Plant', 'Indoor', 550, 'https://placehold.co/400x300?text=Spider+Plant', 'Produces baby plants, safe around pets.', 'Medium', 'Once a week', 'Medium', 'Bright indirect light', 'Easy', true, 18),
('Peace Lily', 'Indoor', 1200, 'https://placehold.co/400x300?text=Peace+Lily', 'White flowers, droops when thirsty.', 'High', '2-3 times a week', 'Low', 'Shade or indirect light', 'Medium', false, 10),
('Areca Palm', 'Indoor', 1800, 'https://placehold.co/400x300?text=Areca+Palm', 'Tall feathery palm for living rooms.', 'Medium', 'Once a week', 'Medium', 'Bright indirect light', 'Medium', true, 8),
('Boston Fern', 'Indoor', 1100, 'https://placehold.co/400x300?text=Boston+Fern', 'Lush hanging fern that loves humidity.', 'High', 'Keep soil moist', 'Medium', 'Filtered light', 'Hard', true, 12),
('Jade Plant', 'Succulent', 750, 'https://placehold.co/400x300?text=Jade+Plant', 'Thick leaves store water, lives for years.', 'Low', 'Every 2 weeks', 'High', 'Bright light, 4-6 hours', 'Easy', false, 14),
('Basil', 'Herb', 300, 'https://placehold.co/400x300?text=Basil', 'Fresh leaves for cooking.', 'High', 'Every 1-2 days', 'High', 'Full sun, 6+ hours', 'Easy', true, 40),
('Rosemary', 'Herb', 500, 'https://placehold.co/400x300?text=Rosemary', 'Fragrant herb, hates wet soil.', 'Low', 'Once every 10 days', 'High', 'Full sun', 'Medium', true, 16),
('Bunny Ear Cactus', 'Succulent', 650, 'https://placehold.co/400x300?text=Bunny+Ear+Cactus', 'Cute pad-shaped cactus.', 'Low', 'Every 2-3 weeks', 'High', 'Full sun', 'Easy', true, 11),
('Mint', 'Herb', 350, 'https://placehold.co/400x300?text=Mint', 'Spreads fast, great for tea.', 'High', 'Every 1-2 days', 'Medium', 'Partial sun', 'Easy', false, 25);