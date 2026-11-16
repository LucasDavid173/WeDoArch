// Fontes sob a licença Pexels, que dispensa crédito visível na interface.
// Os originais ficam na pasta de ferramentas; somente as versões web são públicas.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const sources = JSON.parse(await readFile("scripts/ambient-film-sources.json", "utf8"));
await mkdir(".tools", { recursive: true });
await mkdir("public/videos", { recursive: true });
const localFfmpeg = path.resolve(".tools/full-ffmpeg/package/ffmpeg.exe");
const ffmpeg = process.env.FFMPEG_PATH || (existsSync(localFfmpeg) ? localFfmpeg : "ffmpeg");
function run(args) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`FFmpeg não concluiu a preparação (${result.status}).`);
}
for (const source of sources) {
  if (!existsSync(source.original)) {
    const response = await fetch(source.sourceFile);
    if (!response.ok) throw new Error(`Falha no download: ${response.status}`);
    await writeFile(source.original, Buffer.from(await response.arrayBuffer()));
  }
  const output = `public/videos/${source.file}`;
  if (![`${output}.mp4`, `${output}-mobile.mp4`, `${output}-poster.jpg`].every(existsSync)) {
    const probe = spawnSync(ffmpeg, ["-hide_banner", "-i", source.original], { encoding: "utf8" });
    const match = probe.stderr?.match(/Duration: (\d+):(\d+):([\d.]+)/);
    if (!match) throw new Error(`Não foi possível medir ${source.original}.`);
    const duration = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
    const end = Math.min(9.5, duration - 0.15);
    const speed = 9.5 / end;
    // Todos os percursos têm aproximadamente 8s, com câmera lenta e volta dissolvida.
    const filter = `[0:v]trim=end=${end},setpts=${speed}*(PTS-STARTPTS),fps=30,scale=1920:1080,split=3[body][tail][head];[body]trim=start=1.5:end=8,setpts=PTS-STARTPTS[main];[tail]trim=start=8:end=9.5,setpts=PTS-STARTPTS[t];[head]trim=start=0:end=1.5,setpts=PTS-STARTPTS[h];[t][h]blend=all_expr='A*(1-T/1.5)+B*T/1.5':shortest=1[blend];[main][blend]concat=n=2:v=1:a=0,format=yuv420p[out]`;
    run(["-i", source.original, "-filter_complex", filter, "-map", "[out]", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-movflags", "+faststart", `${output}.mp4`]);
    run(["-i", `${output}.mp4`, "-vf", "scale=1280:720", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-movflags", "+faststart", `${output}-mobile.mp4`]);
    run(["-ss", `${1.5 / speed}`, "-i", source.original, "-frames:v", "1", "-vf", "scale=1920:1080", "-q:v", "2", `${output}-poster.jpg`]);
  }
  console.log(`Preparado: ${source.file}`);
}
await writeFile("public/videos/creditos.json", JSON.stringify({
  license: "https://www.pexels.com/license/",
  attributionRequired: false,
  checked: "2026-11-14",
  use: "Mídia de ambientação da abertura. Não integra registros de projetos da We Do Arch.",
  processing: "Recorte, câmera lenta quando necessário, versões 1080p/720p sem áudio e dissolução para loop.",
  sources: sources.map((source) => ({ id: source.id, file: source.file, title: source.title, author: source.author, sourcePage: source.sourcePage, sourceFile: source.sourceFile })),
}, null, 2) + "\n");
console.log("Cinco vídeos, posters e licenças preparados em public/videos/.");
