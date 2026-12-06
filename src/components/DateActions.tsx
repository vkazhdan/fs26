"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Input, Label, Rating, RatingInput, Textarea } from "./ui";

type Props = { id: number; status: "PLANNED" | "DONE"; doneAt: string | null; rating: number | null; review: string | null; photoIds: number[] };

export default function DateActions({ id, status, doneAt, rating: r0, review: rv0, photoIds }: Props) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(doneAt ?? new Date().toISOString().slice(0, 10));
  const [rating, setRating] = useState(r0 ?? 5);
  const [review, setReview] = useState(rv0 ?? "");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const done = status === "DONE";

  async function save() {
    setBusy(true);
    await fetch(`/api/dates/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ doneAt: date, rating, review }) });
    if (files.length) {
      const fd = new FormData();
      files.forEach((f) => fd.append("photos", f));
      await fetch(`/api/dates/${id}/photos`, { method: "POST", body: fd });
    }
    setFiles([]); setOpen(false); setEditing(false); setBusy(false);
    router.refresh();
  }
  async function removePhoto(pid: number) {
    await fetch(`/api/photos/${pid}`, { method: "DELETE" });
    router.refresh();
  }
  async function remove() {
    if (!confirm("Видалити це побачення?")) return;
    await fetch(`/api/dates/${id}`, { method: "DELETE" });
    router.push("/");
    router.refresh();
  }

  const showForm = open || editing;

  return (
    <div className="space-y-4">
      {done && !editing && (
        <Card className="space-y-3">
          <div className="text-sm text-ink-2">Відбулось: {doneAt && new Date(doneAt).toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" })}</div>
          <Rating value={r0 ?? 0} size="text-xl" />
          {rv0 && <p className="whitespace-pre-wrap">{rv0}</p>}
        </Card>
      )}

      {photoIds.length > 0 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {photoIds.map((pid) => (
            <div key={pid} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/photos/${pid}`} alt="Фото з побачення" className="aspect-square w-full rounded-glass-sm border border-glass-border object-cover shadow-glass" />
              <button onClick={() => removePhoto(pid)} title="Видалити фото" aria-label="Видалити фото" className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur">×</button>
            </div>
          ))}
        </div>
      )}

      {showForm ? (
        <Card className="space-y-4">
          <div>
            <Label>Дата</Label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <div className="mb-1 text-sm font-medium text-ink-2">Наскільки було класно?</div>
            <RatingInput value={rating} onChange={setRating} />
          </div>
          <div>
            <Label>Відгук</Label>
            <Textarea value={review} onChange={(e) => setReview(e.target.value)} rows={4} placeholder="Як усе пройшло?" />
          </div>
          <div>
            <Label>Фото</Label>
            <input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} className="mt-1 block w-full text-sm text-ink-2 file:mr-3 file:min-h-11 file:rounded-xl file:border-0 file:bg-white/70 file:px-4 file:text-sm file:font-medium file:text-accent-strong" />
          </div>
          <div className="flex gap-3">
            <Button onClick={save} disabled={busy}>Зберегти</Button>
            <Button variant="ghost" onClick={() => { setOpen(false); setEditing(false); }}>Скасувати</Button>
          </div>
        </Card>
      ) : (
        <div className="flex flex-wrap gap-3">
          {done ? (
            <Button variant="secondary" onClick={() => setEditing(true)}>Редагувати відгук / додати фото</Button>
          ) : (
            <Button onClick={() => setOpen(true)}>✓ Відмітити виконаним</Button>
          )}
          <Button variant="danger" onClick={remove}>Видалити</Button>
        </div>
      )}
    </div>
  );
}
