import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BuyCarsPage from './pages/BuyCarsPage';
import CarDetailPage from './pages/CarDetailPage';
import SellCarPage from './pages/SellCarPage';
import UsedCarConsultationPage from './pages/UsedCarConsultationPage';
import CarComparisonPage from './pages/CarComparisonPage';
import VehicleInspectionPage from './pages/VehicleInspectionPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutPage from './pages/AboutPage';
import GuidesPage from './pages/GuidesPage';
import GuideDetailPage from './pages/GuideDetailPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import { resolveSeoForPath, buildStructuredDataGraph } from './utils/seo';
import { initAnalytics, trackPageView } from './utils/analytics';
import { warmUpApi } from './api/client';

const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

function setMetaAttr(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function setCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    initAnalytics();
    const seo = resolveSeoForPath(pathname);
    document.title = seo.title;

    setMetaAttr('meta[name="description"]', 'content', seo.description);
    setMetaAttr('meta[name="robots"]', 'content', seo.robots);
    setCanonical(seo.canonical);
    setMetaAttr('meta[property="og:title"]', 'content', seo.title);
    setMetaAttr('meta[property="og:description"]', 'content', seo.description);
    setMetaAttr('meta[property="og:type"]', 'content', seo.ogType || 'website');
    setMetaAttr('meta[property="og:url"]', 'content', seo.canonical);
    setMetaAttr('meta[name="twitter:title"]', 'content', seo.title);
    setMetaAttr('meta[name="twitter:description"]', 'content', seo.description);

    const existingScript = document.getElementById('mt-dynamic-ldjson');
    if (existingScript) existingScript.remove();

    const graph = buildStructuredDataGraph(seo);
    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = 'mt-dynamic-ldjson';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }

    trackPageView(pathname, seo.title);
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AdminRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div className="container page-section">Loading...</div>;
  return (
    <Suspense fallback={<div className="container page-section">Loading portal...</div>}>
      {!user || user.role !== 'admin' ? <AdminLoginPage /> : <AdminDashboard />}
    </Suspense>
  );
}

export function AppShell() {
  useEffect(() => {
    warmUpApi();
  }, []);

  return (
    <AuthProvider>
      <RouteMeta />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyCarsPage />} />
          <Route path="/buy-a-car" element={<Navigate to="/buy" replace />} />
          <Route path="/cars/:id" element={<CarDetailPage />} />
          <Route path="/sell" element={<SellCarPage />} />
          <Route path="/sell-your-car" element={<Navigate to="/sell" replace />} />
          <Route path="/used-car-consultation" element={<UsedCarConsultationPage />} />
          <Route path="/car-comparison" element={<CarComparisonPage />} />
          <Route path="/vehicle-inspection" element={<VehicleInspectionPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/blog" element={<Navigate to="/guides" replace />} />
          <Route path="/guides/:slug" element={<GuideDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminRoute />} />
          <Route path="/admin-login" element={<AdminRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </AuthProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
