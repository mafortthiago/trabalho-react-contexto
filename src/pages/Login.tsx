import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export const Login: React.FC = () => {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Preencha nome e email");
      return;
    }
    login({ name, email });
    setName("");
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: 360, margin: "1rem auto", display: "grid", gap: 8 }}
    >
      <label>
        Nome
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Email
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
