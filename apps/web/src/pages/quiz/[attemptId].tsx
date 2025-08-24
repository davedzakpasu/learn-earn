import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { api } from "../../lib/api";

type SubmitResp = {
  score: number;
  passed: boolean;
  reward?: { amount?: number; status?: string };
};

export default function Quiz() {
  const { query } = useRouter();
  const [qs, setQs] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = sessionStorage.getItem("currentQuestions");
    if (saved) setQs(JSON.parse(saved));
  }, []);

  const choose = (id: string, choice: string) =>
    setAnswers((a) => ({ ...a, [id]: choice }));

  const submit = async () => {
    const token = localStorage.getItem("jwt")!;
    const payload = Object.entries(answers).map(([questionId, choice]) => ({
      questionId,
      choice,
    }));
    const res = await api<SubmitResp>(`/attempts/${query.attemptId}/submit`, {
      method: "POST",
      body: JSON.stringify({ answers: payload }),
      token,
    });
    alert(
      `Score: ${res.score}\nReward: ${res.reward?.amount ?? 0} (${
        res.reward?.status
      })`
    );
  };

  return (
    <main style={{ padding: 24 }}>
      <h1>Quiz</h1>
      {qs.map((q) => (
        <div key={q.id} style={{ marginBottom: 16 }}>
          <p>
            <b>{q.stem}</b>
          </p>
          {q.choices.map((c: string) => (
            <label key={c} style={{ display: "block" }}>
              <input
                type="radio"
                name={q.id}
                onChange={() => choose(q.id, c)}
              />{" "}
              {c}
            </label>
          ))}
        </div>
      ))}
      <button onClick={submit}>Submit</button>
    </main>
  );
}
