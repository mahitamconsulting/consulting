import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BuyCarsPage from './pages/BuyCarsPage';
import CarDetailPage from './pages/CarDetailPage';
import SellCarPage from './pages/SellCarPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';

function AdminRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div className="container page-section">Loading...</div>;
  if (!user || user.role !== 'admin') {
    return <AdminLoginPage />;
  }
  return <AdminDashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyCarsPage />} />
          <Route path="/cars/:id" element={<CarDetailPage />} />
          <Route path="/sell" element={<SellCarPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminRoute />} />
          <Route path="/admin-login" element={<AdminRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
