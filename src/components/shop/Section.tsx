import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function SectionHeading({ eyebrow, title, action }: { eyebrow?: string | undefined; title: string; action?: { label: string | undefined; tag?: string | undefined } }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="text-3xl md:text-4xl">{title}</h2>
      </div>
      {action && <Link to="/shop" search={action.tag ? { tag: action.tag } : {}} className="shrink-0 border-b border-foreground/40 pb-0.5 text-[11px] tracking-[0.2em] uppercase hover:border-gold hover:text-gold">{action.label}</Link>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string | undefined; title: string; children?: ReactNode | undefined }) {
  return (
    <div className="container-luxe pt-10 pb-8 md:pt-14">
      {children}
      {eyebrow && <p className="eyebrow mt-4">{eyebrow}</p>}
      <h1 className="mt-2 text-4xl md:text-5xl">{title}</h1>
    </div>
  );
}
