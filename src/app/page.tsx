import Link from "next/link";
import { db, type DateRow } from "../lib/db";
import { ButtonLink, Card, Chip, EmptyState, PageTitle, Rating } from "../components/ui";

export const dynamic = "force-dynamic";

const fmt = (s: string) => new Date(s.replace(" ", "T")).toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" });

export default async function Home({ searchParams }: { searchParams: Promise<{ type?: string; status?: string }> }) {
  const { type, status } = await searchParams;
  const where: string[] = [];
  const args: string[] = [];
  if (type === "TALK" || type === "IDEA") { where.push("type = ?"); args.push(type); }
  if (status === "PLANNED" || status === "DONE") { where.push("status = ?"); args.push(status); }
  const rows = db.prepare(
    `SELECT * FROM dates ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY created_at DESC, id DESC`
  ).all(...args) as DateRow[];

  const chip = (label: string, href: string, active: boolean) => <Chip key={label} href={href} active={active}>{label}</Chip>;
  const q = (t?: string, s?: string) => {
    const p = new URLSearchParams();
    if (t) p.set("type", t);
    if (s) p.set("status", s);
    const str = p.toString();
    return str ? `/?${str}` : "/";
  };

  return (
    <div className="space-y-5">
      <PageTitle>Історія побачень</PageTitle>
      <div className="flex flex-wrap items-center gap-2">
        {chip("Усі", q(undefined, status), !type)}
        {chip("💬 Розмова", q("TALK", status), type === "TALK")}
        {chip("💡 Ідея", q("IDEA", status), type === "IDEA")}
        <span className="mx-1 text-ink-3">|</span>
        {chip("Будь-який статус", q(type), !status)}
        {chip("Заплановані", q(type, "PLANNED"), status === "PLANNED")}
        {chip("Виконані", q(type, "DONE"), status === "DONE")}
      </div>
      {rows.length === 0 ? (
        <EmptyState action={<ButtonLink href="/new">Створити побачення</ButtonLink>}>
          Тут поки порожньо. Час запланувати перше побачення!
        </EmptyState>
      ) : (
        <ul className="space-y-3">
          {rows.map((d) => (
            <li key={d.id}>
              <Link href={`/dates/${d.id}`} className="block">
                <Card interactive>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-medium">{d.type === "TALK" ? "💬" : "💡"} {d.title}</div>
                      <div className="text-sm text-ink-2">
                        {d.status === "DONE" && d.done_at ? `Відбулось ${fmt(d.done_at)}` : `Створено ${fmt(d.created_at)}`}
                      </div>
                    </div>
                    <div className="text-right text-sm">
                      {d.status === "DONE" ? <Rating value={d.rating ?? 0} /> : <Chip>заплановано</Chip>}
                    </div>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
