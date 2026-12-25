import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Navbar } from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import { Admin } from "./pages/Admin";
import { Cart } from "./pages/Cart";
import { Login } from "./pages/Login";
import { Orders } from "./pages/Orders";
import { Products } from "./pages/Products";

function Private({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (user === undefined) return <p>Loading...</p>;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Private><Admin /></Private>} />
          <Route path="/cart" element={<Private><Cart /></Private>} />
          <Route path="/orders" element={<Private><Orders /></Private>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
