# We Do Arch — Arquitetura e Interiores

Site institucional da We Do Arch (Natal/RN), em Next.js 16, React 19 e TypeScript. Publicado na Netlify em [wedoarch.netlify.app](https://wedoarch.netlify.app/).

## Executar

Requer Node.js 22 (`.nvmrc`) e npm.

```powershell
npm ci
npm run dev        # http://127.0.0.1:3000
```

Build de produção local: `npm run build` e depois `npm start -- --port 3001`. Para abrir no celular na mesma rede: `npm start -- --hostname 0.0.0.0 --port 3002` e o IP do computador.

Antes de enviar alterações: `npm run lint`, `npm run typecheck` e `npm run build`.

## Estrutura

```
src/
  app/                 rotas (App Router), metadados, API de contato
  components/
    layout/            cabeçalho, rodapé, marca, tema, apresentação inicial, retorno
    sections/          blocos de página: abertura, serviços, retrato, contato
    projects/          cartões, filtros, galeria e galeria ampliada
    effects/           revelações, cursor, progresso, atração magnética
    ui/                botão e título de seção
  content/             textos, coleções, contatos e metadados das fotos
  lib/                 contato, histórico de navegação, foco de diálogos
  styles/              globals (base), experience (abertura), controls (botões), effects (efeitos)
public/
  images/hd/           fotografias usadas pelo site
  videos/              vídeos verticais da abertura no celular
  brand/               wordmark em SVG
scripts/               preparo de fotos, vídeos e wordmark (não fazem parte do build)
```

Onde editar:

| Finalidade | Arquivo |
| --- | --- |
| Dados e contatos institucionais | `src/content/site.ts` |
| Coleções, textos e fotos de cada coleção | `src/content/projects.ts` |
| Fotos do carrossel e vídeos da abertura | `src/content/ambient-film.ts` |

Os efeitos (carrossel automático com pausa, transições entre páginas, cursor, revelações) respeitam `prefers-reduced-motion`. As transições entre páginas usam `ViewTransition` do React; navegadores sem suporte trocam a página sem animação.

## Mídias

Os originais (fotos e ZIP de vídeos recebidos em 22/11/2026) ficam **fora do repositório**, em `C:\WeDoArch-originais`. Não são necessários para o build: o site usa apenas os derivados prontos em `public/`.

- **Fotos:** `node scripts/prepare-photos.mjs` lê os originais e gera `public/images/hd/` (ampliação 2x com Lanczos3, nitidez adaptativa e contraste +2,5%, sem alteração de cor) e `src/content/photo-meta.json` (dimensões e placeholders). Para outra pasta de originais, defina `MEDIA_ORIGINALS`. Para incluir uma foto, acrescente-a no mapeamento do script e use `hd("nome")` no conteúdo.
- **Vídeos:** `node scripts/prepare-videos.mjs` gera os cinco MP4 verticais e os posters. Requer FFmpeg com libx264 (`FFMPEG_PATH`) e os vídeos extraídos do ZIP em `<originais>/videos/`.
- **Wordmark:** `node scripts/prepare-wordmark.mjs` recria `public/brand/wordmark.svg` a partir de `public/images/marca-referencia.png` (também usada como ícone).

A resolução das fotos originais (1280 px) limita a nitidez. Originais em resolução maior melhorariam a qualidade.

Créditos: “Material fornecido pela We Do Arch · autoria fotográfica não informada”. Não atribuir autoria, clientes ou locais sem confirmação, nem apresentar as coleções como um único projeto.

## Deploy na Netlify

O repositório [LucasDavid173/WeDoArch](https://github.com/LucasDavid173/WeDoArch), branch `main`, publica o site. `netlify.toml` define `npm run build` e a saída `.next`, e a Netlify configura o adaptador do Next.js automaticamente. Não defina `NODE_ENV=production` na instalação: as ferramentas de build estão em `devDependencies`.

Variáveis de ambiente (painel da Netlify, escopos Builds e Functions):

| Variável | Valor |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://wedoarch.netlify.app` (padrão em produção quando ausente). É fixada no build: depois de alterá-la, gere um novo deploy. |
| `SITE_INDEXABLE` | `false` enquanto o conteúdo estiver em revisão |
| `CONTACT_FORM_ENABLED` | `false`. Para ativar o formulário, configure também `RESEND_API_KEY`, `CONTACT_FROM` e `CONTACT_TO`, nunca no código. |

A indexação só é liberada com `SITE_INDEXABLE=true` **e** `site.demonstration: false` em `src/content/site.ts`. Veja `.env.example`.

Depois de publicar, confira homepage, as quatro coleções, estúdio, contato e privacidade, em desktop e celular, além de canonicals, sitemap, robots e Open Graph com o domínio real.

## Pendências antes da publicação definitiva

Confirmar com as sócias, sem preencher dados por suposição:

- Títulos, subtítulos, conceitos, descrições e tags das quatro coleções. A coleção “Banheiros & lavabos” mantém a rota `/projetos/tempo-de-pausa`.
- Autoria e créditos de fotos e vídeos, autorização de uso da imagem das sócias e marca vetorial oficial.
- Apresentação das sócias, serviços, abrangência do atendimento e as quatro etapas da jornada.
- Contatos: `(84) 99458-3940`, `wedoarchi@gmail.com`, `@we.do.arch` e `bio.site/wedoarch`.
- Texto de privacidade (armazenamento local, provedor, retenção) e a data “Edição de apresentação · 14 de novembro de 2026”.
- Títulos e descrições para SEO antes de liberar a indexação. O aviso “Título e textos em revisão” acompanha essa decisão.
