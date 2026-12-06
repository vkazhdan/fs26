import { notFound } from "next/navigation";
import { db, type DateRow, type Idea, type Question } from "../../../lib/db";
import DateActions from "../../../components/DateActions";
import { BackLink, Card, PageTitle } from "../../../components/ui";

export const dynamic = "force-dynamic";

export default async function DatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const d = db.prepare("SELECT * FROM dates WHERE id = ?").get(Number(id)) as DateRow | undefined;
  if (!d) notFound();
  const questions = db.prepare(
    "SELECT q.* FROM date_questions dq JOIN questions q ON q.id = dq.question_id WHERE dq.date_id = ? ORDER BY dq.position"
  ).all(d.id) as Question[];
  const idea = d.idea_id ? (db.prepare("SELECT * FROM ideas WHERE id = ?").get(d.idea_id) as Idea) : null;
  const photos = db.prepare("SELECT id FROM photos WHERE date_id = ? ORDER BY id").all(d.id) as { id: number }[];

  return (
    <div className="space-y-5">
      <BackLink href="/">← Історія</BackLink>
      <PageTitle>{d.type === "TALK" ? "💬" : "💡"} {d.title}</PageTitle>

      {idea && (
        <Card>
          <p>{idea.description}</p>
          <div className="mt-1 text-xs text-ink-3">{idea.category}</div>
        </Card>
      )}
      {questions.length > 0 && (
        <ol className="space-y-3">
          {questions.map((q, i) => (
            <li key={q.id}>
              <Card><span className="mr-2 font-semibold text-accent-strong">{i + 1}.</span>{q.text}</Card>
            </li>
          ))}
        </ol>
      )}

      <DateActions
        id={d.id}
        status={d.status}
        doneAt={d.done_at}
        rating={d.rating}
        review={d.review}
        photoIds={photos.map((p) => p.id)}
      />
    </div>
  );
}
