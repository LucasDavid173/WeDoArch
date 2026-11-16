import Image from "next/image";
import { site } from "@/content/site";

export function FounderPortrait({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  if (!site.foundersPhoto) return null;
  return <figure className={`founder-portrait ${className}`}>
    <Image
      src={site.foundersPhoto}
      alt="As sócias da We Do Arch, em fotografia do canal oficial do escritório"
      width={550}
      height={550}
      unoptimized
      priority={priority}
    />
    <figcaption><span>As sócias da We Do Arch</span><span>Natal · RN</span></figcaption>
  </figure>;
}
