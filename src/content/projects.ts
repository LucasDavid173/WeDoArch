import { hd, type MediaPhoto, type PhotoName } from "./media";

export const categories = ["Todos", "Residencial", "Interiores", "Banheiros e Lavabos", "Áreas gourmet"] as const;
export type Category = Exclude<(typeof categories)[number], "Todos">;
export type ProjectPhoto = MediaPhoto & { alt: string; credit: string; source: string; position?: string };
export type Project = {
  slug: string;
  title: string;
  category: Category;
  subtitle: string;
  description: string;
  concept: string;
  tags: string[];
  demo: boolean;
  featured: boolean;
  photos: ProjectPhoto[];
  location?: string;
  status?: string;
  model3d?: { src: string; poster: string }; // Reservado a um GLB/glTF autorizado, carregado sob demanda.
};

// Fotos HD geradas por scripts/prepare-photos.mjs; o link de créditos abre o arquivo completo.
const photo = (file: PhotoName, alt: string, position?: string): ProjectPhoto => ({
  ...hd(file), alt, credit: "Material fornecido pela We Do Arch · autoria fotográfica não informada", source: hd(file).src, position,
});

// Coleções de ambientes: o agrupamento não implica um único projeto ou execução.
// Mapeamento aprovado em 22/11/2026. Títulos e textos editoriais ainda aguardam revisão.
export const projects: Project[] = [
  {
    slug: "luz-e-permanencia", title: "Luz & permanência", category: "Residencial", subtitle: "O encontro entre o dentro e o fora.",
    description: "Uma seleção de referências sobre luz natural, aberturas generosas e a continuidade entre ambientes. Nesta atmosfera, o espaço convida a desacelerar e a perceber a passagem do dia.",
    concept: "Um olhar sobre a relação entre arquitetura, natureza e o tempo de habitar.", tags: ["Luz natural", "Integração", "Tons neutros"], demo: false, featured: true,
    photos: [photo("residencial-fachada-diurna", "Vista frontal diurna de fachada residencial com painel de madeira, jardim e garagem"), photo("residencial-fachada-noturna", "Vista noturna de fachada residencial com iluminação, jardim e varanda"), photo("residencial-entrada", "Entrada residencial com escada entre o jardim e painel de madeira")],
  },
  {
    slug: "essencia-natural", title: "Essência natural", category: "Interiores", subtitle: "Texturas que convidam a ficar.",
    description: "Madeira, tecidos e uma paleta suave compõem esta seleção visual. As fotografias exploram a materialidade dos interiores e o equilíbrio entre objetos, luz e espaço livre.",
    concept: "Referências de materialidade e de composições que valorizam o essencial.", tags: ["Madeira", "Texturas", "Paleta natural"], demo: false, featured: true,
    photos: [photo("interiores-jantar", "Sala de jantar com mesa clara, cadeiras de madeira, lustre e espelho", "center 70%"), photo("interiores-cozinha", "Cozinha com bancada clara, cooktop, coifa e armários claros"), photo("interiores-adega", "Adega com garrafas em suportes de parede, bancada e refrigeradores")],
  },
  {
    slug: "tempo-de-pausa", title: "Banheiros & lavabos", category: "Banheiros e Lavabos", subtitle: "Detalhes para o cuidado cotidiano.",
    description: "Uma seleção de banheiro e lavabo, com bancadas de pedra, espelhos e iluminação. Diferentes ambientes, reunidos nesta coleção por categoria.",
    concept: "Um olhar sobre bancadas, revestimentos e iluminação nos espaços de cuidado.", tags: ["Bancadas", "Revestimentos", "Iluminação"], demo: false, featured: false,
    photos: [photo("banheiros-banheiro", "Banheiro com bancada clara, armários, espelhos, box de vidro e banheira"), photo("banheiros-lavabo", "Lavabo com cuba de pedra, espelho oval e parede com revestimento texturizado")],
  },
  {
    slug: "a-mesa-e-o-encontro", title: "À mesa, o encontro", category: "Áreas gourmet", subtitle: "Espaços para compartilhar.",
    description: "Uma seleção de ambientes que aproxima o preparo, a conversa e a convivência. Superfícies, mobiliário e luz ajudam a observar novas possibilidades para os espaços de encontro.",
    concept: "Referências de ambientes integrados e de momentos em volta da mesa.", tags: ["Convivência", "Integração", "Materialidade"], demo: false, featured: false,
    photos: [photo("gourmet-balcao", "Área gourmet com balcão claro, banquetas, churrasqueira e plantas"), photo("gourmet-mesa", "Área gourmet com mesa, cadeiras, televisão e cozinha integrada")],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
