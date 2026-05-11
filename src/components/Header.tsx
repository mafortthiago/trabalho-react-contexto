import React from "react";
import { useAuth } from "../hooks/useAuth";

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  return (
    <header
      style={{
        padding: 12,
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <strong>Meu aplicativo</strong>
      </div>
      <div>
        {user ? (
          <>
            <span style={{ marginRight: 8 }}>
              {user.name} ({user.email})
            </span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <span>Não logado</span>
        )}
      </div>
    </header>
  );
};

export default Header;
