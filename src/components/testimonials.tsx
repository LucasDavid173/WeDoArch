import type { Testimonial } from "@/content/site";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const verified = items.filter((item) => item.authorized);
  if (!verified.length) return null;
  return <section className="container section testimonials" aria-label="Depoimentos de clientes"><span className="eyebrow">Histórias compartilhadas</span>{verified.map((item) => <figure key={item.id}><blockquote>“{item.quote}”</blockquote><figcaption>{item.name}{item.project && <span> · {item.project}</span>}</figcaption></figure>)}</section>;
}
