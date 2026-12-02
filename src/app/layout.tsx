import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { site } from "@/content/site";
import { ExperienceEffects } from "@/components/effects/experience-effects";
import { WelcomeIntro } from "@/components/layout/welcome-intro";
import { ReturnNavigation } from "@/components/layout/return-navigation";
import "@/styles/globals.css";
import "@/styles/experience.css";
import "@/styles/controls.css";
import "@/styles/effects.css";

const sans = localFont({ src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", variable: "--font-sans", display: "swap" });
const serif = localFont({ src: [
  { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
  { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
], variable: "--font-serif", display: "swap" });

const indexable = process.env.SITE_INDEXABLE === "true" && !site.demonstration;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "We Do Arch — Arquitetura e Interiores em Natal", template: "%s | We Do Arch" },
  description: site.description,
  robots: { index: indexable, follow: indexable },
  openGraph: { type: "website", locale: "pt_BR", siteName: "We Do Arch", title: "We Do Arch — Espaços para viver", description: site.description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "We Do Arch — Arquitetura e interiores" }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: site.logo, apple: site.logo },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f7f4ef" }, { media: "(prefers-color-scheme: dark)", color: "#20211f" }] };

const themeScript = `(function(){try{var t=localStorage.getItem('wda-theme');document.documentElement.dataset.theme=(t==='dark'||t==='light')?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){if(!localStorage.getItem('wda-theme')){document.documentElement.dataset.theme=e.matches?'dark':'light';window.dispatchEvent(new Event('themechange'));}});}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: site.name, description: site.description, sameAs: [site.instagram, site.links], address: { "@type": "PostalAddress", addressLocality: "Natal", addressRegion: "RN", addressCountry: "BR" } };
  return <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><ExperienceEffects /><WelcomeIntro /><Header /><main id="conteudo" tabIndex={-1}><ReturnNavigation />{children}</main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /></body></html>;
}
