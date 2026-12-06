import { BackLink, Button, ButtonLink, Card, Chip, EmptyState, ErrorNote, Input, Label, Loading, PageTitle, Rating, Textarea } from "../../components/ui";

const colors: [string, string][] = [
  ["accent", "bg-accent"], ["accent-solid", "bg-accent-solid"], ["accent-strong", "bg-accent-strong"], ["accent-soft", "bg-accent-soft"],
  ["ink", "bg-ink"], ["ink-2", "bg-ink-2"], ["ink-3", "bg-ink-3"], ["danger", "bg-danger"],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-3">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignPage() {
  return (
    <div className="space-y-8">
      <BackLink href="/">← Історія</BackLink>
      <PageTitle>Design</PageTitle>

      <Section title="Кольори">
        <div className="grid grid-cols-4 gap-3">
          {colors.map(([n, c]) => (
            <div key={n} className="space-y-1 text-xs text-ink-2">
              <div className={`h-12 rounded-2xl border border-glass-border ${c}`} />{n}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Радіуси та тіні">
        <div className="grid grid-cols-2 gap-3">
          <Card className="text-sm">rounded-glass + shadow-glass</Card>
          <Card interactive className="rounded-glass-sm text-sm">rounded-glass-sm · hover</Card>
        </div>
      </Section>

      <Section title="Кнопки">
        <div className="flex flex-wrap gap-3">
          <Button>Основна</Button>
          <Button variant="secondary">Вторинна</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Видалити</Button>
          <Button disabled>Недоступна</Button>
          <ButtonLink href="/new">Посилання-кнопка</ButtonLink>
        </div>
      </Section>

      <Section title="Чипи">
        <div className="flex flex-wrap gap-2">
          <Chip>заплановано</Chip>
          <Chip tone="solid">Відбулось</Chip>
          <Chip href="/design">Фільтр</Chip>
          <Chip href="/design" active>Активний фільтр</Chip>
        </div>
      </Section>

      <Section title="Оцінка">
        <div className="space-y-1">
          <Rating value={5} size="text-xl" />
          <Rating value={3} size="text-xl" />
          <Rating value={1} size="text-xl" />
        </div>
      </Section>

      <Section title="Поля">
        <Card className="space-y-4">
          <div><Label>Дата</Label><Input type="date" defaultValue="2026-12-06" /></div>
          <div><Label>Відгук</Label><Textarea rows={3} placeholder="Як усе пройшло?" /></div>
        </Card>
      </Section>

      <Section title="Картка побачення">
        <Card interactive>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="font-medium">💬 Вечір запитань під пледом</div>
              <div className="text-sm text-ink-2">Відбулось 12 грудня 2026 р.</div>
            </div>
            <Rating value={4} />
          </div>
        </Card>
      </Section>

      <Section title="Стани">
        <EmptyState action={<ButtonLink href="/new">Створити побачення</ButtonLink>}>Тут поки порожньо. Час запланувати перше побачення!</EmptyState>
        <ErrorNote>Не вдалося зберегти. Спробуйте ще раз.</ErrorNote>
        <Loading />
      </Section>
    </div>
  );
}
