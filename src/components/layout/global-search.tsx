import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

/**
 * Plek voor de globale zoekbalk (klantnaam, kenteken, telefoonnummer).
 * Is bewust uitgeschakeld totdat klanten en voertuigen bestaan; het zoeken
 * wordt gekoppeld bij de stap 'Universele zoekfunctie'.
 */
export function GlobalSearch() {
  return (
    <div role="search" className="relative w-full max-w-xl">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        aria-hidden
      />
      <Input
        type="search"
        disabled
        aria-label="Zoeken op klantnaam, kenteken of telefoonnummer"
        placeholder="Zoek op klantnaam, kenteken of telefoonnummer"
        className="pl-9"
      />
    </div>
  );
}
