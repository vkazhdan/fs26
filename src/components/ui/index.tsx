import Link from "next/link";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/* Glass surface */
export function Card({ children, className, interactive }: { children: ReactNode; className?: string; interactive?: boolean }) {
  return (
    <div
      className={cx(
        "rounded-glass border border-glass-border bg-glass p-4 shadow-glass backdrop-blur-xl backdrop-saturate-150",
        interactive && "transition hover:bg-glass-strong hover:shadow-glass-hover",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* Buttons */
type Variant = "primary" | "secondary" | "ghost" | "danger";
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium transition disabled:opacity-50 disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  primary: "bg-accent-solid text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] hover:bg-accent-solid-hover",
  secondary: "border border-glass-border bg-glass-strong text-accent-strong backdrop-blur hover:bg-white/80",
  ghost: "text-ink-2 hover:bg-white/50",
  danger: "text-ink-3 hover:bg-white/50 hover:text-danger",
};
const btnClass = (v: Variant, extra?: string) => cx(base, variants[v], extra);

export function Button({ variant = "primary", className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={btnClass(variant, className)} {...p} />;
}
export function ButtonLink({ href, variant = "primary", className, children }: { href: string; variant?: Variant; className?: string; children: ReactNode }) {
  return <Link href={href} className={btnClass(variant, className)}>{children}</Link>;
}

/* Chip / badge */
export function Chip({ children, href, active, tone = "glass" }: { children: ReactNode; href?: string; active?: boolean; tone?: "glass" | "solid" }) {
  const cls = cx(
    "inline-flex min-h-8 items-center rounded-2xl px-3 text-xs font-medium",
    active || tone === "solid" ? "bg-accent-solid text-white" : "border border-glass-border bg-glass-strong text-accent-strong",
  );
  return href ? <Link href={href} className={cx(cls, "min-h-11 text-sm sm:min-h-9")}>{children}</Link> : <span className={cls}>{children}</span>;
}

/* Rating */
export function Rating({ value, size = "text-base" }: { value: number; size?: string }) {
  return (
    <span className={cx("tracking-widest text-star", size)} aria-label={`Оцінка: ${value} з 5`}>
      {"★".repeat(value)}<span className="opacity-35">{"★".repeat(5 - value)}</span>
    </span>
  );
}
export function RatingInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex gap-1 text-3xl" role="radiogroup" aria-label="Оцінка">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={n === value}
          aria-label={`${n}`}
          onClick={() => onChange(n)}
          className={cx("min-h-11 min-w-11 rounded-full transition hover:bg-white/50", n <= value ? "text-star" : "text-star/30")}
        >★</button>
      ))}
    </div>
  );
}

/* Form fields */
const field =
  "mt-1 block w-full rounded-2xl border border-glass-border bg-white/60 px-4 py-3 text-base text-ink placeholder:text-ink-3 backdrop-blur focus:bg-white/80";
export function Input(p: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={cx(field, p.className)} />;
}
export function Textarea(p: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...p} className={cx(field, p.className)} />;
}
export function Label({ children }: { children: ReactNode }) {
  return <label className="block text-sm font-medium text-ink-2">{children}</label>;
}

/* States */
export function EmptyState({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <Card className="p-8 text-center">
      <p className="mb-4 text-ink-2">{children}</p>
      {action}
    </Card>
  );
}
export function ErrorNote({ children }: { children: ReactNode }) {
  return <div role="alert" className="rounded-glass-sm border border-danger/30 bg-white/60 px-4 py-3 text-sm text-danger">{children}</div>;
}
export function Loading({ children = "Завантаження…" }: { children?: ReactNode }) {
  return <p className="animate-pulse text-sm text-ink-3" role="status">{children}</p>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="text-2xl font-semibold tracking-tight">{children}</h1>;
}
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex min-h-11 items-center text-sm text-accent-strong hover:underline">{children}</Link>;
}
