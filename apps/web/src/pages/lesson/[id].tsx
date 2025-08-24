import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { api } from "../../lib/api";

type Lesson = { id: string; title: string };

export default function LessonPage() {
  const { query } = useRouter();
  const [lesson, setLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    if (typeof query.id === "string") {
      api<Lesson>(`/lessons/${query.id}`).then(setLesson);
    }
  }, [query.id]);

  const start = async () => {
    const token = localStorage.getItem("jwt")!;
    const s = await api<{ attemptId: string; questions: any[] }>(
      `/attempts/${query.id}/start`,
      { method: "POST", body: JSON.stringify({}), token }
    );
    sessionStorage.setItem("currentQuestions", JSON.stringify(s.questions));
    location.href = `/quiz/${s.attemptId}`;
  };

  if (!lesson) return null;
  return (
    <main style={{ padding: 24 }}>
      <h1>{lesson.title}</h1>
      <button onClick={start}>Start Quiz</button>
    </main>
  );
}
