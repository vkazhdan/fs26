"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Idea, Question } from "../../lib/db";
import { Button, Card, PageTitle } from "../../components/ui";

type Type = "TALK" | "IDEA" | null;

export default function NewDate() {
  const router = useRouter();
  const [type, setType] = useState<Type>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (t: "TALK" | "IDEA", exclude: number[] = []) => {
    const res = await fetch(`/api/suggestions?type=${t}&exclude=${exclude.join(",")}`, { cache: "no-store" });
    const data = await res.json();
    if (t === "TALK") setQuestions(data); else setIdeas(data);
  }, []);

  useEffect(() => { if (type) load(type); }, [type, load]);

  async function create(body: object) {
    setBusy(true);
    const res = await fetch("/api/dates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const { id } = await res.json();
    router.push(`/dates/${id}`);
    router.refresh();
  }

  if (!type) {
    return (
      <div className="space-y-5">
        <PageTitle>Яке побачення сьогодні?</PageTitle>
        <button onClick={() => setType("TALK")} className="block w-full text-left">
          <Card interactive className="p-6">
            <div className="text-xl font-medium">💬 Розмова</div>
            <p className="mt-1 text-ink-2">Питання одне до одного — щоб поговорити по-справжньому.</p>
          </Card>
        </button>
        <button onClick={() => setType("IDEA")} className="block w-full text-left">
          <Card interactive className="p-6">
            <div className="text-xl font-medium">💡 Ідея</div>
            <p className="mt-1 text-ink-2">Кілька ідей, як провести час — оберіть одну й реалізуйте.</p>
          </Card>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <button onClick={() => setType(null)} className="inline-flex min-h-11 items-center text-sm text-accent-strong hover:underline">← Інший тип</button>
      {type === "TALK" ? (
        <>
          <PageTitle>Питання для розмови</PageTitle>
          <ol className="space-y-3">
            {questions.map((q, i) => (
              <li key={q.id}>
                <Card>
                  <span className="mr-2 font-semibold text-accent-strong">{i + 1}.</span>{q.text}
                  <div className="mt-1 text-xs text-ink-3">{q.category}</div>
                </Card>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" disabled={busy} onClick={() => load("TALK", questions.map((q) => q.id))}>🔀 Інші питання</Button>
            <Button disabled={busy || !questions.length} onClick={() => create({ type: "TALK", questionIds: questions.map((q) => q.id) })}>Обрати ці питання</Button>
          </div>
        </>
      ) : (
        <>
          <PageTitle>Оберіть ідею</PageTitle>
          <ul className="space-y-3">
            {ideas.map((i) => (
              <li key={i.id}>
                <button disabled={busy} onClick={() => create({ type: "IDEA", ideaId: i.id })} className="block w-full text-left disabled:opacity-50">
                  <Card interactive>
                    <div className="font-medium">{i.title}</div>
                    <div className="text-sm text-ink-2">{i.description}</div>
                    <div className="mt-1 text-xs text-ink-3">{i.category}</div>
                  </Card>
                </button>
              </li>
            ))}
          </ul>
          <Button variant="secondary" disabled={busy} onClick={() => load("IDEA", ideas.map((i) => i.id))}>🔀 Інші ідеї</Button>
        </>
      )}
    </div>
  );
}
