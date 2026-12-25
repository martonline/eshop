import { useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../api";
import { useAuth } from "../hooks/useAuth";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(register: boolean) {
    try {
      if (register) await api.register(email, password);
      await login(email, password);
      navigate("/");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(false); }}>
      <h1>Log in</h1>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password (8+)" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Log in</button>
      <button type="button" onClick={() => submit(true)}>Register</button>
      <p>{error}</p>
    </form>
  );
}
