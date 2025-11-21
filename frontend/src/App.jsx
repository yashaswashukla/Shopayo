import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ShopProvider } from "./context/ShopContext";
import { useAuth } from "./context/AuthContext";
import { useShop } from "./context/ShopContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ShopSetup from "./pages/ShopSetup";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Traders from "./pages/Traders";
import PurchaseInvoice from "./pages/PurchaseInvoice";
import SaleInvoice from "./pages/SaleInvoice";
import Invoices from "./pages/Invoices";
import InvoiceDetail from "./pages/InvoiceDetail";
import Payments from "./pages/Payments";
import Inventory from "./pages/Inventory";
import TraderStatement from "./pages/TraderStatement";
import Profile from "./pages/Profile";

function PrivateRoute({ children }) {
  const { user, loading: authLoading } = useAuth();
  const { currentShop, loading: shopLoading, createShop } = useShop();

  if (authLoading || shopLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!currentShop) {
    return <ShopSetup onComplete={createShop} />;
  }

  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route
        path="/register"
        element={user ? <Navigate to="/" /> : <Register />}
      />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="traders" element={<Traders />} />
        <Route path="invoices/purchase/new" element={<PurchaseInvoice />} />
        <Route path="invoices/sale/new" element={<SaleInvoice />} />
        <Route path="invoices" element={<Invoices />} />
        <Route path="invoices/:invoiceId" element={<InvoiceDetail />} />
        <Route path="payments" element={<Payments />} />
        <Route path="inventory" element={<Inventory />} />
        <Route
          path="traders/:traderId/statement"
          element={<TraderStatement />}
        />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <ShopProvider>
          <AppRoutes />
        </ShopProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
