import Link from "next/link";

export function Brand() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5 rounded-lg">
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-lg bg-primary text-lg font-bold text-primary-foreground"
      >
        E
      </span>
      <span className="leading-tight">
        <span className="block text-base font-bold">Elfy</span>
        <span className="block text-xs text-muted">Pakosha Auto’s</span>
      </span>
    </Link>
  );
}
