import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <section className="container not-found"><span className="eyebrow">404 · Um caminho diferente</span><h1>Este espaço ainda<br /><em>não existe por aqui.</em></h1><p>Continue explorando o nosso olhar sobre arquitetura e interiores.</p><Button asChild><Link href="/projetos">Explorar as seleções <ArrowUpRight size={18} /></Link></Button><Link href="/" className="text-link">Voltar ao início</Link></section>;
}
