import React from "react";
import { useAuth } from "../hooks/useAuth";

export const Footer: React.FC = () => {
  const { user } = useAuth();
  return (
    <footer
      style={{
        padding: 12,
        borderTop: "1px solid #ddd",
        marginTop: 24,
        textAlign: "center",
      }}
    >
      <small>
        {user
          ? `Logado como ${user.name} (${user.email})`
          : "Usuário não autenticado"}
      </small>
    </footer>
  );
};

export default Footer;
