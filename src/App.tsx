import React from "react";
import { AuthProvider } from "./context/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { useAuth } from "./hooks/useAuth";
import { Login } from "./pages/Login";

const MainContent: React.FC = () => {
  const { user } = useAuth();
  return (
    <main style={{ padding: 16 }}>
      {user ? <h2>Bem-vindo, {user.name}!</h2> : <Login />}
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Header />
      <MainContent />
      <Footer />
    </AuthProvider>
  );
};
