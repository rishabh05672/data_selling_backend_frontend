import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Pricing from '@/pages/Pricing'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Marketplace from '@/pages/Marketplace'
import DatasetDetail from '@/pages/DatasetDetail'
import BuyerDashboard from '@/pages/BuyerDashboard'
import SellerDashboard from '@/pages/SellerDashboard'
import Cart from '@/pages/Cart'
import VerifyOTP from '@/pages/VerifyOTP'
import ForgotPassword from '@/pages/ForgotPassword'
import ResetPassword from '@/pages/ResetPassword'
import UploadDataset from '@/pages/UploadDataset'
import AdminDashboard from '@/pages/AdminDashboard'
import PaymentSuccess from '@/pages/PaymentSuccess'
import PaymentCancel from '@/pages/PaymentCancel'
import Wishlist from '@/pages/Wishlist'
import DatasetRequest from '@/pages/DatasetRequest'
import ProtectedRoute from '@/components/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="verify-otp" element={<VerifyOTP />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="marketplace" element={<Marketplace />} />
        <Route path="dataset/:id" element={<DatasetDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="payment-success" element={<PaymentSuccess />} />
        <Route path="payment-cancel" element={<PaymentCancel />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="requests" element={<DatasetRequest />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<BuyerDashboard />} />
        </Route>
        
        <Route element={<ProtectedRoute allowedRoles={['SELLER', 'ADMIN']} />}>
          <Route path="seller/dashboard" element={<SellerDashboard />} />
          <Route path="upload-dataset" element={<UploadDataset />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="admin/dashboard" element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
