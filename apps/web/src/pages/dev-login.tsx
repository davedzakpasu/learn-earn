import { useState } from "react";
import { api } from "../lib/api";
export default function DevLogin() {
  const [token, setToken] = useState("demo");
  const go = async () => {
    const res = await api("/auth/pi/verify", {
      method: "POST",
      body: JSON.stringify({ token }),
    });
    localStorage.setItem("jwt", res.jwt);
    location.href = "/";
  };
  return (
    <main style={{ padding: 24 }}>
      <h1>Dev Login</h1>
      <input value={token} onChange={(e) => setToken(e.target.value)} />
      <button onClick={go}>Login</button>
    </main>
  );
}
