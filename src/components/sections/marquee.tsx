// Faixa editorial em movimento contínuo. Decorativa: as expressões já aparecem no site.
const words = ["Arquitetura", "Interiores", "Luz, matéria e vida", "Espaço, pessoas e possibilidades", "Natal · RN"];

export function Marquee() {
  return <div className="marquee" aria-hidden="true">
    <div className="marquee-track">
      {[0, 1].map((group) => <div className="marquee-group" key={group}>
        {words.map((word, index) => <span key={word} className={index % 2 ? "marquee-em" : undefined}>{word}<i>✦</i></span>)}
      </div>)}
    </div>
  </div>;
}
