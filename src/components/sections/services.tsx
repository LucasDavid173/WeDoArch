import { ArrowUpRight, Layers2, Scan } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/site";
import { Reveal } from "@/components/effects/reveal";
import { ServicePreview } from "@/components/sections/service-preview";

export function Services() {
  return <div className="services-list">
    <ServicePreview images={services.map((service) => ({ ...service.preview, alt: "" }))} />
    {services.map((service, index) => <Reveal key={service.title} delay={index * 0.1}><Link href={`/contato?tipo=${encodeURIComponent(service.title)}`} className="service-row" data-preview={index}><div className="service-name"><span className="service-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{service.icon === "architecture" ? <Scan size={28} strokeWidth={1} /> : <Layers2 size={28} strokeWidth={1} />}<h3>{service.title}</h3></div><div className="service-copy"><p>{service.description}</p><span className="eyebrow">{service.detail}</span></div><ArrowUpRight size={25} strokeWidth={1} className="service-arrow" /></Link></Reveal>)}
  </div>;
}
