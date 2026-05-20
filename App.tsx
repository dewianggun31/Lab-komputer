import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Materi } from './pages/Materi';
import { Simulasi } from './pages/Simulasi';
import { VideoTutorial } from './pages/VideoTutorial';
import { Quiz } from './pages/Quiz';
import { Tentang } from './pages/Tentang';
export function App() {
  return (
    <BrowserRouter>
      {/* Toaster for global feedback notifications */}
      <Toaster position="top-center" richColors expand={true} />

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="materi" element={<Materi />} />
          <Route path="simulasi" element={<Simulasi />} />
          <Route path="video" element={<VideoTutorial />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="tentang" element={<Tentang />} />
        </Route>
      </Routes>
    </BrowserRouter>);

}