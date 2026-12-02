// Gera as fotografias do site a partir dos originais fornecidos pela We Do Arch.
// Entrada: pasta de originais fora do repositório (padrão: ../WeDoArch-originais,
// ou a variável MEDIA_ORIGINALS). Os originais nunca são alterados.
// Saída: public/images/hd/*.webp e src/content/photo-meta.json (dimensões + placeholder).
//
// Processamento conservador, para não alterar a leitura dos ambientes:
// - orientação EXIF aplicada e conversão para sRGB;
// - ampliação 2x com Lanczos3 (mais nítida que a interpolação do navegador);
// - nitidez adaptativa: reforça contornos e quase não toca áreas lisas, evitando
//   realçar os artefatos de compressão do WhatsApp;
// - contraste +2,5%, sem mudança de cor ou saturação.
//
// Uso: node scripts/prepare-photos.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(process.env.MEDIA_ORIGINALS || "../WeDoArch-originais");
const folder = path.join(root, "WhatsApp Unknown 2026-11-22 at 11.58.45");
// Mapeamento aprovado em 22/11/2026 (F01–F11).
const photos = [
  ["F01", path.join(root, "WhatsApp Image 2026-11-22 at 11.49.45.jpeg"), "socias"],
  ["F07", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.41 (2).jpeg"), "residencial-fachada-diurna"],
  ["F04", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.40 (3).jpeg"), "residencial-fachada-noturna"],
  ["F05", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.40.jpeg"), "residencial-entrada"],
  ["F11", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.41.jpeg"), "interiores-jantar"],
  ["F02", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.40 (1).jpeg"), "interiores-cozinha"],
  ["F09", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.41 (4).jpeg"), "interiores-adega"],
  ["F08", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.41 (3).jpeg"), "banheiros-banheiro"],
  ["F10", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.41 (5).jpeg"), "banheiros-lavabo"],
  ["F03", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.40 (2).jpeg"), "gourmet-balcao"],
  ["F06", path.join(folder, "WhatsApp Image 2026-11-22 at 11.49.41 (1).jpeg"), "gourmet-mesa"],
];
const scale = 2;
const contrast = 1.025;
const output = process.env.PHOTOS_OUTPUT || "public/images/hd";

for (const [, file] of photos) if (!existsSync(file)) throw new Error(`Original não encontrado: ${file}. Defina MEDIA_ORIGINALS.`);
await mkdir(output, { recursive: true });
const meta = {};
for (const [id, original, name] of photos) {
  // Decodifica uma vez, já orientada e em sRGB, como nos masters aprovados.
  const { data, info } = await sharp(original).rotate().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const source = () => sharp(data, { raw: info });
  const result = await source()
    .resize({ width: info.width * scale, height: info.height * scale, kernel: "lanczos3" })
    .sharpen({ sigma: 1.1, m1: 0.5, m2: 2.4, x1: 2.5, y2: 12, y3: 22 })
    .linear(contrast, -128 * (contrast - 1))
    .webp({ quality: 92, effort: 6, smartSubsample: true })
    .toFile(`${output}/${name}.webp`);
  // Placeholder de 16 px: o next/image amplia e desfoca enquanto a foto carrega.
  const blur = await source().resize({ width: 16 }).webp({ quality: 50 }).toBuffer();
  meta[name] = { src: `/images/hd/${name}.webp`, width: result.width, height: result.height, blurDataURL: `data:image/webp;base64,${blur.toString("base64")}` };
  console.log(`${id} ${name}: ${info.width}x${info.height} -> ${result.width}x${result.height} (${Math.round(result.size / 1024)} KB)`);
}
if (!process.env.PHOTOS_OUTPUT) {
  await writeFile("src/content/photo-meta.json", JSON.stringify(meta, null, 2) + "\n");
  console.log("Metadados gravados em src/content/photo-meta.json");
}
