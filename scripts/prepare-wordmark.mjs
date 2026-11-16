// Transcrição vetorial dos traços existentes na marca oficial, sem redesenhar letras.
// O arquivo original permanece intacto. A moldura da capa não integra o wordmark.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const { data, info } = await sharp("public/images/marca-referencia.png").removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const pixels = new Uint8Array(width * height);
for (let i = 0; i < pixels.length; i++) {
  const offset = i * channels;
  pixels[i] = (data[offset] + data[offset + 1] + data[offset + 2]) / 3 < 224 ? 1 : 0;
}
const seen = new Uint8Array(pixels.length);
const components = [];
for (let i = 0; i < pixels.length; i++) {
  if (!pixels[i] || seen[i]) continue;
  const queue = [i];
  seen[i] = 1;
  let minX = width, maxX = 0, minY = height, maxY = 0;
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const index = queue[cursor];
    const x = index % width, y = Math.floor(index / width);
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const nextX = x + dx, nextY = y + dy;
      const next = nextY * width + nextX;
      if (nextX < 0 || nextX >= width || nextY < 0 || nextY >= height || !pixels[next] || seen[next]) continue;
      seen[next] = 1; queue.push(next);
    }
  }
  if (queue.length > 100 && minY > 100 && maxY < 430 && minX > 180) components.push({ indices: queue, minX, minY, maxX, maxY });
}
if (components.length !== 8) throw new Error(`Esperados oito grupos de letras da marca original; encontrados ${components.length}.`);
const mask = new Uint8Array(pixels.length);
for (const component of components) for (const index of component.indices) mask[index] = 1;
const left = Math.min(...components.map((c) => c.minX));
const top = Math.min(...components.map((c) => c.minY));
const right = Math.max(...components.map((c) => c.maxX));
const bottom = Math.max(...components.map((c) => c.maxY));
// Cada faixa segue os pixels originais. SVG evita a compressão e o fundo da capa.
const runs = [];
for (let y = top; y <= bottom; y++) {
  for (let x = left; x <= right; x++) {
    if (!mask[y * width + x]) continue;
    const start = x;
    while (x <= right && mask[y * width + x]) x++;
    runs.push(`M${start - left} ${y - top}h${x - start}v1h-${x - start}z`);
  }
}
await mkdir("public/brand", { recursive: true });
await writeFile("public/brand/wordmark.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${right - left + 1} ${bottom - top + 1}"><title>We do Arch</title><path fill="#242a26" d="${runs.join("")}"/></svg>\n`);
console.log(`Wordmark oficial: ${right - left + 1} × ${bottom - top + 1}; ${components.length} grupos preservados.`);
