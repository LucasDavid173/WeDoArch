"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="container not-found"><span className="eyebrow">Uma pausa inesperada</span><h1>Vamos tentar<br /><em>mais uma vez?</em></h1><p>Não foi possível carregar este conteúdo agora.</p><Button onClick={reset}>Tentar novamente</Button></section>;
}
