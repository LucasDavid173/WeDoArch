// Imagens ilustrativas. Não representam projetos da We Do Arch.
import { mkdir, writeFile } from "node:fs/promises";
const photos = {
  living: "photo-1600210492486-724fe5c67fb0",
  house: "photo-1600607687920-4e2a09cf159d",
  interior: "photo-1600607687939-ce8a6c25118c",
  detail: "photo-1600210491892-03d54c0aaf87",
  bedroom: "photo-1611892440504-42a792e24d32",
  kitchen: "photo-1556912172-45b7abe8b7e1",
};
await mkdir("public/images", { recursive: true });
await Promise.all(Object.entries(photos).map(async ([name, id]) => {
  const response = await fetch(`https://images.unsplash.com/${id}?auto=format&fit=crop&w=2200&q=85`);
  if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) throw new Error(`Download inválido: ${name}, ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(`public/images/${name}.jpg`, bytes);
  console.log(`${name}: ${bytes.length} bytes`);
}));
