import Link from "next/link";

// Letras extraídas dos traços da marca original; a capa completa fica preservada.
export function Brand({ footer = false }: { footer?: boolean }) {
  return <Link href="/" className={`brand${footer ? " brand-footer" : ""}`} aria-label="We Do Arch — página inicial">
    <span className="brand-mark" aria-hidden="true" />
    <span className="brand-descriptor">Arquitetura<br />& interiores</span>
  </Link>;
}
