import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider }    from './context/AuthContext';
import { CartProvider }    from './context/CartContext';
import Navbar              from './components/layout/Navbar';
import Footer              from './components/layout/Footer';
import ProtectedRoute      from './components/layout/ProtectedRoute';

import HomePage            from './pages/HomePage';
import ShopPage            from './pages/ShopPage';
import ProductDetailPage   from './pages/ProductDetailPage';
import CartPage            from './pages/CartPage';
import CheckoutPage        from './pages/CheckoutPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import OrdersPage          from './pages/OrdersPage';
import ProfilePage         from './pages/ProfilePage';
import NotFoundPage        from './pages/NotFoundPage';

function AppLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          {/* Public */}
          <Route path="/"              element={<HomePage />} />
          <Route path="/shop"          element={<ShopPage />} />
          <Route path="/product/:id"   element={<ProductDetailPage />} />
          <Route path="/cart"          element={<CartPage />} />
          <Route path="/login"         element={<LoginPage />} />
          <Route path="/register"      element={<RegisterPage />} />

          {/* Protected */}
          <Route path="/checkout" element={
            <ProtectedRoute><CheckoutPage /></ProtectedRoute>
          }/>
          <Route path="/orders" element={
            <ProtectedRoute><OrdersPage /></ProtectedRoute>
          }/>
          <Route path="/profile" element={
            <ProtectedRoute><ProfilePage /></ProtectedRoute>
          }/>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppLayout />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
