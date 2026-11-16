import { ArrowUpRight, Layers2, Scan } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/site";
import { Reveal } from "./reveal";

export function Services() {
  return <div className="services-list">{services.map((service, index) => <Reveal key={service.title} delay={index * 0.1}><Link href={`/contato?tipo=${encodeURIComponent(service.title)}`} className="service-row"><div className="service-name">{service.icon === "architecture" ? <Scan size={28} strokeWidth={1} /> : <Layers2 size={28} strokeWidth={1} />}<h3>{service.title}</h3></div><div className="service-copy"><p>{service.description}</p><span className="eyebrow">{service.detail}</span></div><ArrowUpRight size={25} strokeWidth={1} className="service-arrow" /></Link></Reveal>)}</div>;
}
