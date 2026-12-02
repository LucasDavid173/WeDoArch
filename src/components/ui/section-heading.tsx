import type { ReactNode } from "react";

export function SectionHeading({ label, children, aside }: { label: string; children: ReactNode; aside?: ReactNode }) {
  return <div className="section-heading"><div><span className="eyebrow">{label}</span><h2>{children}</h2></div>{aside && <div className="section-aside">{aside}</div>}</div>;
}
