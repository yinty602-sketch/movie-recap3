import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MobileLayout } from './components/layout/MobileLayout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import MovieDetail from './pages/MovieDetail';
import CreateRecap from './pages/CreateRecap';
import MyRecaps from './pages/MyRecaps';
import Profile from './pages/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <MobileLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/create" element={<CreateRecap />} />
          <Route path="/my-recaps" element={<MyRecaps />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </MobileLayout>
    </BrowserRouter>
  );
}
