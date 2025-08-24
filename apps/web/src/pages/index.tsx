import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Home() {
  const [lessons, setLessons] = useState<any[]>([]);
  useEffect(() => {
    api("/lessons").then(setLessons).catch(console.error);
  }, []);
  return (
    <main style={{ padding: 24 }}>
      <h1>Learn & Earn</h1>
      <ul>
        {lessons.map((l) => (
          <li key={l.id}>
            <a href={`/lesson/${l.id}`}>
              {l.title} — {l.category}
            </a>
          </li>
        ))}
      </ul>
      <p>
        <a href="/dev-login">Dev Login</a>
      </p>
    </main>
  );
}
