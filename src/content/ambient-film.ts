import { hd } from "./media";

// Materiais fornecidos pela We Do Arch, na ordem V01–V05 aprovada em 22/11/2026.
// Proveniência: public/videos/wedoarch-creditos.json. Vídeos gerados por scripts/prepare-videos.mjs.
// As fotos das molduras largas usam as versões HD (scripts/prepare-photos.mjs).
const scenes = [
  { id: "quarto", caption: "Luz, matéria e vida", description: "Quarto com cabeceira recortada, lustre e iluminação quente.", photo: { ...hd("residencial-fachada-diurna"), alt: "Vista frontal diurna de fachada residencial com jardim e garagem", position: "50% 45%" } },
  { id: "cozinha", caption: "Detalhes que conectam", description: "Cozinha compacta com armários claros, bancada e nichos iluminados.", photo: { ...hd("gourmet-balcao"), alt: "Área gourmet com balcão, banquetas, churrasqueira e plantas", position: "60% 50%" } },
  { id: "lavabo", caption: "Arquitetura que se revela", description: "Lavabo com cuba de pedra, espelho oval e parede texturizada.", photo: { ...hd("gourmet-mesa"), alt: "Área gourmet com mesa, cadeiras e cozinha integrada", position: "50% 55%" } },
  { id: "banheiro", caption: "Espaços que acolhem", description: "Banheiro com bancada, espelhos, box de vidro e banheira.", photo: { ...hd("banheiros-banheiro"), alt: "Banheiro com bancada, espelhos, box de vidro e banheira", position: "50% 55%" } },
  { id: "fachada", caption: "Novas formas de habitar", description: "Fachada residencial com jardim e escada de acesso.", photo: { ...hd("residencial-fachada-noturna"), alt: "Vista noturna de fachada residencial com iluminação e jardim", position: "50% 45%" } },
];

export const ambientFilms = scenes.map((scene) => ({
  ...scene,
  src: `/videos/wedoarch-${scene.id}.mp4`,
  // A fonte já tem 576 × 1024: reutilizá-la evita reduzir a nitidez no celular.
  mobileSrc: `/videos/wedoarch-${scene.id}.mp4`,
  poster: `/videos/wedoarch-${scene.id}-poster.webp`,
}));
export type AmbientFilmSource = (typeof ambientFilms)[number];
// Os vídeos de oito segundos começam a dissolver para a próxima cena 1,8 s antes do fim.
export const ambientAdvanceMs = 6200;
