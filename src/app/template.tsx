import { ViewTransition } from "react";

// Cada navegação remonta o template: a página anterior sai rápido e a nova sobe em foco.
// Capas nomeadas (cartão → página da coleção) se transformam por cima dessa transição.
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition enter="page-enter" exit="page-exit" default="none">
    <div className="page-transition">{children}</div>
  </ViewTransition>;
}
