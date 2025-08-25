// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Common
import ProtectedRoute from "./components/common/ProtectedRoute";
import UserSidebar from "./components/user/UserSidebar";

// Auth
import AuthPage from "./pages/auth/AuthPage";


import AdminOrders from "./pages/admin/Orders"; 
import Reports from "./pages/admin/Reports"; 

// User pages
import Home from "./pages/user/Home";
import CanteenPage from "./pages/user/CanteenPage";
import Cart from "./pages/user/Cart";
import Orders from "./pages/user/Orders";
import Profile from "./pages/user/Profile";
import AboutUs from "./pages/user/AboutUs";

// Admin pages
import Dashboard from "./pages/admin/Dashboard";
import ManageMenu from "./pages/admin/ManageMenu";

// Student Layout component
const StudentLayout = ({ children }) => (

    <main className="flex-1 p-6">
      {children}
    </main>
);

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Routes>
          {/* Auth - No sidebar */}
          <Route path="/auth" element={<AuthPage />} />

          {/* Home route without sidebar */}
          <Route
            path="/"
            element={
              <ProtectedRoute role="student">
                <Home />
              </ProtectedRoute>
            }
          />

          {/* Other student routes with sidebar */}
          <Route
            path="/about"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <AboutUs />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/canteen/:slug"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <CanteenPage />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <Cart />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <Orders />
                </StudentLayout>
              </ProtectedRoute>
            }
          />

<Route
  path="/admin/:canteenId"
  element={
    <ProtectedRoute role="admin">
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/:canteenId/manage"
  element={
    <ProtectedRoute role="admin">
      <ManageMenu />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/:canteenId/orders"
  element={
    <ProtectedRoute role="admin">
      <AdminOrders />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/:canteenId/reports"
  element={
    <ProtectedRoute role="admin">
      <Reports />
    </ProtectedRoute>
  }
/>

          <Route
            path="/profile"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <Profile />
                </StudentLayout>
              </ProtectedRoute>
            }
          />

          {/* Admin routes - No sidebar */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage"
            element={
              <ProtectedRoute role="admin">
                <ManageMenu />
              </ProtectedRoute>
            }
          />

          

          {/* Fallback → go to /auth */}
          <Route path="*" element={<AuthPage />} />
        </Routes>

        <Toaster position="top-right" />
      </div>
    </BrowserRouter>
  );
}

export default App;