import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Footer from './components/Footer';
import NavbarWrapper from './components/NavbarWrapper';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import ProductDetail from './pages/ProductDetail';

import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';

function App() {
  return (
    <Router>

      <NavbarWrapper />

      <Routes>

        {/* Auth Page */}
        <Route path="/" element={<Auth />} />

        {/* User Pages */}
        <Route path="/home" element={<Home />} />

        <Route
          path="/cart"
          element={
           
              <Cart />
           
          }
        />

        <Route path="/product/:id" element={<ProductDetail />} />

        {/* Admin Pages */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/products"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add"
          element={
            <ProtectedRoute adminOnly={true}>
              <AddProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/edit/:id"
          element={
            <ProtectedRoute adminOnly={true}>
              <EditProduct />
            </ProtectedRoute>
          }
        />

      </Routes>

      <Footer />

    </Router>
  )
}

export default App