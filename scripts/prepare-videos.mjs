// Gera os cinco vídeos verticais da abertura (V01–V05) e seus posters.
// Entrada: os MP4 extraídos do ZIP original em <MEDIA_ORIGINALS>/videos/, com os nomes
// originais (padrão: ../WeDoArch-originais/videos). Os originais nunca são alterados.
// Requer FFmpeg com libx264, indicado em FFMPEG_PATH (ou disponível no PATH).
// Saída: public/videos/wedoarch-*.mp4, *-poster.webp e wedoarch-creditos.json.
//
// Uso: FFMPEG_PATH=C:/caminho/ffmpeg.exe node scripts/prepare-videos.mjs
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(process.env.MEDIA_ORIGINALS || "../WeDoArch-originais");
const sources = path.join(root, "videos");
const ffmpeg = process.env.FFMPEG_PATH || "ffmpeg";
const videos = ["quarto", "cozinha", "lavabo", "banheiro", "fachada"];
const work = await mkdtemp(path.join(tmpdir(), "wedoarch-videos-"));
await mkdir("public/videos", { recursive: true });

function run(args) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr || `FFmpeg falhou: ${result.error}`);
}
for (let i = 0; i < videos.length; i++) {
  const id = `V0${i + 1}`;
  const basename = `WhatsApp Video 2026-11-22 at 11.51.13${i ? ` (${i})` : ""}.mp4`;
  const original = path.join(sources, basename);
  if (!existsSync(original)) throw new Error(`Extraia ${basename} do ZIP original para ${sources}.`);
  const probe = spawnSync(ffmpeg, ["-hide_banner", "-i", original], { encoding: "utf8" });
  const match = probe.stderr?.match(/Duration: (\d+):(\d+):([\d.]+)/);
  if (!match) throw new Error(`Não foi possível medir ${original}.`);
  const duration = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
  const end = Math.min(9.5, duration - 0.15);
  const speed = 9.5 / end;
  // Aproximadamente 8 s, com retorno dissolvido de 1,5 s para o loop não "pular".
  // O FFmpeg aplica a rotação de exibição; a resolução vertical original é preservada.
  const filter = `[0:v]trim=end=${end},setpts=${speed}*(PTS-STARTPTS),fps=30,setsar=1,split=3[body][tail][head];[body]trim=start=1.5:end=8,setpts=PTS-STARTPTS[main];[tail]trim=start=8:end=9.5,setpts=PTS-STARTPTS[t];[head]trim=start=0:end=1.5,setpts=PTS-STARTPTS[h];[t][h]blend=all_expr='A*(1-T/1.5)+B*T/1.5':shortest=1[blend];[main][blend]concat=n=2:v=1:a=0,format=yuv420p[out]`;
  const file = `public/videos/wedoarch-${videos[i]}.mp4`;
  run(["-i", original, "-filter_complex", filter, "-map", "[out]", "-an", "-map_metadata", "-1", "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-movflags", "+faststart", file]);
  const frame = path.join(work, `${id}-poster.png`);
  run(["-i", file, "-frames:v", "1", frame]);
  await sharp(frame).webp({ quality: 90, effort: 6 }).toFile(`public/videos/wedoarch-${videos[i]}-poster.webp`);
  console.log(`Preparado ${id}: ${file}`);
}
await writeFile("public/videos/wedoarch-creditos.json", JSON.stringify({
  origin: "Materiais fornecidos pela We Do Arch em 22/11/2026.",
  authorship: "Autoria das gravações não informada. Não há atribuição presumida de filmagem ou execução dos ambientes.",
  processing: "Derivados H.264, 576x1024, sem áudio, faststart, aproximadamente 8 segundos por cena e retorno dissolvido. Originais preservados.",
  scenes: videos.map((name, i) => ({ id: `V0${i + 1}`, file: `wedoarch-${name}.mp4` })),
}, null, 2) + "\n");
