import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import PageLoader from './components/PageLoader';
import FloatingActions from './components/FloatingActions';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';

function BlogRouteLayout() {
  return (
    <div className="min-h-screen bg-[#080B16] text-white">
      <Navbar />
      <BlogPage />
      <Footer />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PageLoader isLoading={loading} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogRouteLayout />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <FloatingActions />
      </BrowserRouter>
    </MotionConfig>
  );
}
