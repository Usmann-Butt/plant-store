import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Shop from './pages/Shop';
import PlantDetails from './pages/PlantDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import FindMyPlant from './pages/FindMyPlant';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/plant/:id" element={<PlantDetails />} />
          <Route path="/find-my-plant" element={<FindMyPlant />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <Toast />
    </>
  );
}