import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MusicPlayer } from './components/MusicPlayer';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { MemoWalls } from './pages/MemoWalls';
import { Quiz } from './pages/Quiz';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-icy-blue text-royal-blue">
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/memo-walls" element={<MemoWalls />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <MusicPlayer />
      </div>
    </BrowserRouter>
  );
}
