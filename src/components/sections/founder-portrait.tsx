import Image from "next/image";
import { site } from "@/content/site";

export function FounderPortrait({ className = "", priority = false, sizes = "(max-width: 600px) min(310px, calc(100vw - 40px)), 360px" }: { className?: string; priority?: boolean; sizes?: string }) {
  const photo = site.foundersPhoto;
  if (!photo) return null;
  return <figure className={`founder-portrait ${className}`}>
    <div className="founder-portrait-frame media-reveal">
      <div className="media-reveal-inner"><Image
        src={photo.src}
        alt="As duas sócias da We Do Arch, em pé, com roupas pretas diante de estantes de madeira"
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        quality={90}
        preload={priority}
        placeholder="blur"
        blurDataURL={photo.blurDataURL}
      /></div>
    </div>
    <figcaption><span>As sócias da We Do Arch</span><span>Natal · RN</span></figcaption>
  </figure>;
}
