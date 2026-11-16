import { ImageResponse } from "next/og";

export const alt = "We Do Arch — Arquitetura e interiores em Natal, RN";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(<div style={{ background: "#efebe4", color: "#30332e", width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "64px 80px", justifyContent: "space-between" }}><div style={{ display: "flex", fontSize: 22, letterSpacing: 5 }}>WE DO ARCH · ARQUITETURA & INTERIORES</div><div style={{ fontSize: 86, lineHeight: 1.12, display: "flex", flexDirection: "column" }}><span>O espaço de viver</span><span>do seu jeito.</span></div><div style={{ display: "flex", fontSize: 22, borderTop: "1px solid #aaa295", paddingTop: 24, justifyContent: "space-between" }}><span>Natal, Rio Grande do Norte</span><span>Espaços para viver. Histórias para pertencer.</span></div></div>, size);
}
