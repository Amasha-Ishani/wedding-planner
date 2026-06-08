import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import WeddingPlanner from "./WeddingPlanner";
import Login from "./auth/Login";
import AdminPanel from "./admin/AdminPanel";
import CustomerPanel from "./customer/CustomerPanel";

const AppContent = () => {
  const { currentUser, logout } = useAuth();
  const [page, setPage] = useState("home"); 

  const handleLogout = () => {
    logout();
    setPage("home");
  };

  if (currentUser?.role === "admin") {
    return <AdminPanel onLogout={handleLogout} />;
  }

  if (currentUser?.role === "customer") {
    return <CustomerPanel onLogout={handleLogout} onNavigate={setPage} />;
  }

  if (page === "login") {
    return <Login onNavigate={setPage} />;
  }

  return <WeddingPlanner onLoginClick={() => setPage("login")} />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;