// Cenas de ambientação, independentes dos registros do portfólio.
// Fontes e licenças ficam em scripts/ambient-film-sources.json e public/videos/creditos.json.
const scenes = [
  { id: "interior", caption: "Luz, matéria e vida", description: "Interior com pé-direito alto, teto de madeira e espaços integrados." },
  { id: "escada", caption: "Detalhes que conectam", description: "Escada de madeira com estrutura metálica e guarda-corpo de vidro." },
  { id: "fachada", caption: "Arquitetura que se revela", description: "Fachada contemporânea com varanda de vidro, madeira e revestimento de pedra." },
  { id: "cozinha", caption: "Espaços que acolhem", description: "Cozinha integrada com teto de madeira, iluminação e materiais naturais." },
  { id: "estar", caption: "Novas formas de habitar", description: "Sala contemporânea com grandes esquadrias de madeira e luz natural." },
];

export const ambientFilms = scenes.map((scene) => ({
  ...scene,
  src: `/videos/arquitetura-${scene.id}.mp4`,
  mobileSrc: `/videos/arquitetura-${scene.id}-mobile.mp4`,
  poster: `/videos/arquitetura-${scene.id}-poster.jpg`,
}));
export type AmbientFilmSource = (typeof ambientFilms)[number];
