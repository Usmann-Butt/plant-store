import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import plantsRouter from './routes/plants.js';
import ordersRouter from './routes/orders.js';

const app = express();

app.use(cors());          // lets the React app talk to this server
app.use(express.json());  // lets us read JSON from requests

app.use('/api/plants', plantsRouter);
app.use('/api/orders', ordersRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});