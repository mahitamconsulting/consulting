import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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

const ROUTE_META = {
  '/': {
    title: 'MahiTam Car Consulting — Buy & Sell Cars Online in India',
    description:
      'MahiTam Car Consulting — Independent online car consulting platform in India for personalized car-buying guidance, used car comparisons, and buyer-seller connections.',
  },
  '/buy': {
    title: 'Buy a Car | MahiTam Car Consulting',
    description:
      'Browse available and sold cars on MahiTam Car Consulting. Filter by car name, fuel type, and budget range and submit an enquiry.',
  },
  '/sell': {
    title: 'Sell Your Car | MahiTam Car Consulting',
    description:
      'Submit your car details, RC book photo, and vehicle documents to MahiTam Car Consulting to sell your car smoothly.',
  },
  '/contact': {
    title: 'Contact & Consultation | MahiTam Car Consulting',
    description:
      'Talk to a MahiTam car consulting expert. Request personalized car-buying or selling guidance today.',
  },
};

function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isAdminRoute = pathname.startsWith('/admin');
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = isAdminRoute ? 'MahiTam Portal' : meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.setAttribute('content', isAdminRoute ? 'noindex, nofollow' : 'index, follow');
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', `https://mahitamconsulting.in${pathname}`);
  }, [pathname]);

  return null;
}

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
        <RouteMeta />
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
