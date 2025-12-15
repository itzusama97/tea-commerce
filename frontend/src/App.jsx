import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/pages/auth/LoginPage';
import { SignupPage } from '@/pages/auth/SignupPage';
import { LandingPage } from '@/pages/LandingPage';
import { CollectionsPage } from '@/pages/CollectionsPage';
import { ProductPage } from '@/pages/ProductPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { SuperadminDashboard } from '@/pages/admin/SuperadminDashboard';
import { UsersPage } from '@/pages/admin/UsersPage';
import { AdminsPage } from '@/pages/admin/AdminsPage';
import { ProductsPage } from '@/pages/admin/ProductsPage';
import { OrdersPage as AdminOrdersPage } from '@/pages/admin/OrdersPage';
import { AnalyticsPage } from '@/pages/admin/AnalyticsPage';
import { AdminDemo } from '@/pages/AdminDemo';
import { OrdersPage } from '@/pages/OrdersPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { AccessoriesPage } from '@/pages/AccessoriesPage';
import { BlogPage } from '@/pages/BlogPage';
import { ContactPage } from '@/pages/ContactPage';
import { CartProvider } from '@/contexts/CartContext';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

function App() {
  return (
    <Router>
      <CartProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><LandingPage /></ProtectedRoute>} />
          <Route path="/collections" element={<ProtectedRoute><CollectionsPage /></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProtectedRoute><ProductPage /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
          <Route path="/accessories" element={<ProtectedRoute><AccessoriesPage /></ProtectedRoute>} />
          <Route path="/blog" element={<ProtectedRoute><BlogPage /></ProtectedRoute>} />
          <Route path="/contact" element={<ProtectedRoute><ContactPage /></ProtectedRoute>} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><SuperadminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute><UsersPage /></ProtectedRoute>} />
          <Route path="/admin/admins" element={<ProtectedRoute><AdminsPage /></ProtectedRoute>} />
          <Route path="/admin/products" element={<ProtectedRoute><ProductsPage /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute><AdminOrdersPage /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminDemo /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </CartProvider>
    </Router>
  );
}

export default App