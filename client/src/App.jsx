import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BuyCarsPage from './pages/BuyCarsPage';
import CarDetailPage from './pages/CarDetailPage';
import SellCarPage from './pages/SellCarPage';
import UsedCarConsultationPage from './pages/UsedCarConsultationPage';
import CarComparisonPage from './pages/CarComparisonPage';
import AboutPage from './pages/AboutPage';
import GuidesPage from './pages/GuidesPage';
import GuideDetailPage from './pages/GuideDetailPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import NotFoundPage from './pages/NotFoundPage';
import { resolveSeoForPath, SITE_URL } from './utils/seo';

function setMetaAttr(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveSeoForPath(pathname);
    document.title = seo.title;

    setMetaAttr('meta[name="description"]', 'content', seo.description);
    setMetaAttr('meta[name="robots"]', 'content', seo.robots);
    setMetaAttr('link[rel="canonical"]', 'href', seo.canonical);
    setMetaAttr('meta[property="og:title"]', 'content', seo.title);
    setMetaAttr('meta[property="og:description"]', 'content', seo.description);
    setMetaAttr('meta[property="og:url"]', 'content', seo.canonical);
    setMetaAttr('meta[name="twitter:title"]', 'content', seo.title);
    setMetaAttr('meta[name="twitter:description"]', 'content', seo.description);

    const existingScript = document.getElementById('mt-dynamic-ldjson');
    if (existingScript) existingScript.remove();

    const graph = [];
    if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: seo.breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.url,
        })),
      });
    }

    if (seo.article) {
      graph.push({
        '@type': 'Article',
        headline: seo.article.title,
        description: seo.article.description,
        datePublished: seo.article.publishedAt,
        dateModified: seo.article.publishedAt,
        author: {
          '@type': 'Organization',
          name: 'MahiTam Car Consulting',
        },
        publisher: {
          '@type': 'Organization',
          name: 'MahiTam Car Consulting',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/mahitam-logo.jpg`,
          },
        },
        mainEntityOfPage: seo.canonical,
      });
    }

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

    window.scrollTo(0, 0);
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
          <Route path="/used-car-consultation" element={<UsedCarConsultationPage />} />
          <Route path="/car-comparison" element={<CarComparisonPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<GuideDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminRoute />} />
          <Route path="/admin-login" element={<AdminRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
