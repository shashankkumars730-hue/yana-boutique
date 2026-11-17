import { Info } from "lucide-react";
import type { ReactNode } from "react";

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="flex gap-3 border border-gold/50 bg-secondary px-4 py-3 text-sm">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><div>{children}</div>
    </div>
  );
}
