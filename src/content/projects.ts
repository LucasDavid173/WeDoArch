export const categories = ["Todos", "Residencial", "Interiores", "Quartos", "Áreas gourmet"] as const;
export type Category = Exclude<(typeof categories)[number], "Todos">;
export type ProjectPhoto = { src: string; alt: string; credit: string; source: string };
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

const photo = (file: string, alt: string, id: string): ProjectPhoto => ({
  src: `/images/${file}.jpg`, alt, credit: "Unsplash · fotografia ilustrativa", source: `https://images.unsplash.com/${id}`,
});

// Coleção editorial de demonstração. Não são projetos nem fotografias da We Do Arch.
// Substituir registros inteiros por dados aprovados, definir demo:false e preservar os créditos autorizados.
export const projects: Project[] = [
  {
    slug: "luz-e-permanencia", title: "Luz & permanência", category: "Residencial", subtitle: "O encontro entre o dentro e o fora.",
    description: "Uma seleção de referências sobre luz natural, aberturas generosas e a continuidade entre ambientes. Nesta atmosfera, o espaço convida a desacelerar e a perceber a passagem do dia.",
    concept: "Um olhar sobre a relação entre arquitetura, natureza e o tempo de habitar.", tags: ["Luz natural", "Integração", "Tons neutros"], demo: true, featured: true,
    photos: [photo("living", "Ambiente de estar iluminado, com sofá claro e grandes aberturas", "photo-1600210492486-724fe5c67fb0"), photo("house", "Arquitetura residencial contemporânea com áreas abertas e vegetação", "photo-1600607687920-4e2a09cf159d"), photo("interior", "Espaço residencial com madeira, cores claras e luz natural", "photo-1600607687939-ce8a6c25118c")],
  },
  {
    slug: "essencia-natural", title: "Essência natural", category: "Interiores", subtitle: "Texturas que convidam a ficar.",
    description: "Madeira, tecidos e uma paleta suave compõem esta seleção visual. As fotografias exploram a materialidade dos interiores e o equilíbrio entre objetos, luz e espaço livre.",
    concept: "Referências de materialidade e de composições que valorizam o essencial.", tags: ["Madeira", "Texturas", "Paleta natural"], demo: true, featured: true,
    photos: [photo("interior", "Interior em tons claros com elementos naturais e mobiliário contemporâneo", "photo-1600607687939-ce8a6c25118c"), photo("detail", "Composição de sala de estar com mobiliário e texturas suaves", "photo-1600210491892-03d54c0aaf87"), photo("living", "Sala com tecidos claros e entrada de iluminação natural", "photo-1600210492486-724fe5c67fb0")],
  },
  {
    slug: "tempo-de-pausa", title: "Tempo de pausa", category: "Quartos", subtitle: "O conforto de pertencer.",
    description: "Uma atmosfera de recolhimento construída por cores discretas, tecidos e iluminação suave. Um repertório visual para pensar os ambientes de descanso e a sensação de acolhimento.",
    concept: "Uma seleção de referências de conforto, proporção e serenidade.", tags: ["Acolhimento", "Cores suaves", "Descanso"], demo: true, featured: false,
    photos: [photo("bedroom", "Quarto com cama ampla, tons neutros e luz suave", "photo-1611892440504-42a792e24d32"), photo("detail", "Detalhes de mobiliário e tecidos em ambiente residencial", "photo-1600210491892-03d54c0aaf87")],
  },
  {
    slug: "a-mesa-e-o-encontro", title: "À mesa, o encontro", category: "Áreas gourmet", subtitle: "Espaços para compartilhar.",
    description: "Uma seleção de ambientes que aproxima o preparo, a conversa e a convivência. Superfícies, mobiliário e luz ajudam a observar novas possibilidades para os espaços de encontro.",
    concept: "Referências de ambientes integrados e de momentos em volta da mesa.", tags: ["Convivência", "Integração", "Materialidade"], demo: true, featured: false,
    photos: [photo("kitchen", "Cozinha contemporânea com bancada central e bancos", "photo-1556912172-45b7abe8b7e1"), photo("interior", "Ambiente residencial integrado e iluminado", "photo-1600607687939-ce8a6c25118c")],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
