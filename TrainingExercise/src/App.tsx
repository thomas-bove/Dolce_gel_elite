import type { ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AdminCategoriesPage } from './admin/AdminCategoriesPage';
import { AdminLayout } from './admin/AdminLayout';
import { AdminLoginPage } from './admin/AdminLoginPage';
import { AdminProductEditPage } from './admin/AdminProductEditPage';
import { AdminProductsPage } from './admin/AdminProductsPage';
import { CatalogProductPage } from './pages/site/CatalogProductPage';
import { ChiSiamoSite } from './pages/site/ChiSiamoSite';
import { ContattiSite } from './pages/site/ContattiSite';
import { DolceCategoryPage } from './pages/site/DolceCategoryPage';
import { DolceHubPage } from './pages/site/DolceHubPage';
import { DolceTorteCategoryPage } from './pages/site/DolceTorteCategoryPage';
import { DolceTorteGustiPage } from './pages/site/DolceTorteGustiPage';
import { DolceTorteHubPage } from './pages/site/DolceTorteHubPage';
import { DoveSiamoSite } from './pages/site/DoveSiamoSite';
import { HomeSite } from './pages/site/HomeSite';
import { LavoraConNoiSite } from './pages/site/LavoraConNoiSite';
import { NotFoundSite } from './pages/site/NotFoundSite';
import { CateringPage } from './pages/site/CateringPage';
import { SalatoCategoryPage } from './pages/site/SalatoCategoryPage';
import { SalatoHubPage } from './pages/site/SalatoHubPage';

function AdminGate({ children }: { children: ReactNode }) {
  const token = localStorage.getItem('dolcegel_admin_token');
  const location = useLocation();
  if (!token) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeSite />} />
      <Route path="/chi-siamo" element={<ChiSiamoSite />} />
      <Route path="/contatti" element={<ContattiSite />} />
      <Route path="/dove-siamo" element={<DoveSiamoSite />} />
      <Route path="/lavora-con-noi" element={<LavoraConNoiSite />} />
      <Route
        path="/salato/catering"
        element={<Navigate to="/catering" replace />}
      />
      <Route path="/salato" element={<SalatoHubPage />} />
      <Route path="/salato/:slug" element={<SalatoCategoryPage />} />
      <Route path="/catering" element={<CateringPage />} />
      <Route path="/dolce/prodotto/:id" element={<CatalogProductPage />} />
      <Route path="/dolce/torte/gusti" element={<DolceTorteGustiPage />} />
      <Route
        path="/dolce/torte/:category"
        element={<DolceTorteCategoryPage />}
      />
      <Route path="/dolce/torte" element={<DolceTorteHubPage />} />
      <Route path="/dolce/:slug" element={<DolceCategoryPage />} />
      <Route path="/dolce" element={<DolceHubPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <AdminGate>
            <AdminLayout />
          </AdminGate>
        }
      >
        <Route index element={<Navigate to="prodotti" replace />} />
        <Route path="prodotti" element={<AdminProductsPage />} />
        <Route path="prodotti/:id" element={<AdminProductEditPage />} />
        <Route path="categorie" element={<AdminCategoriesPage />} />
      </Route>
      <Route path="*" element={<NotFoundSite />} />
    </Routes>
  );
}
