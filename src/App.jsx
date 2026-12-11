import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import useLoadAll from './hooks/useLoadAll';
import MenuPage from './pages/MenuPage';
import DishDetailsPage from './pages/DishDetailsPage';
import DishFormPage from './pages/DishFormPage';
import TablesPage from './pages/TablesPage';
import NewOrderPage from './pages/NewOrderPage';
import KitchenPage from './pages/KitchenPage';
import ReportPage from './pages/ReportPage';
import NotFound from './pages/NotFound';

export default function App() {
  useLoadAll();
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/tables" replace />} />
          <Route path="/dishes" element={<MenuPage />} />
          <Route path="/dishes/new" element={<DishFormPage />} />
          <Route path="/dishes/:id" element={<DishDetailsPage />} />
          <Route path="/dishes/:id/edit" element={<DishFormPage />} />
          <Route path="/tables" element={<TablesPage />} />
          <Route path="/orders/new/:tableId" element={<NewOrderPage />} />
          <Route path="/kitchen" element={<KitchenPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
