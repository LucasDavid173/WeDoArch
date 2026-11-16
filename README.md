# We Do Arch — Arquitetura e Interiores

Website institucional em **Next.js 16.4.6 / App Router, React 19, TypeScript, Tailwind CSS 4, Motion e Lucide**. Implementado para apresentação local, sem publicar nem enviar mensagens reais durante o desenvolvimento.

## Executar

Node.js 20.9+ (validado com 22.13.1) e npm.

```powershell
cd C:\WeDoArch
npm ci
npm run dev
```

Abrir `http://127.0.0.1:3000`. Fontes e imagens estão hospedadas localmente; o site não precisa consultar bancos de imagem durante a navegação.

Produção com servidor Node.js:

```powershell
npm run build
npm start
```

O formulário usa rota de servidor; não usar exportação estática se quiser habilitá-lo. Hospedagens compatíveis com Next.js podem executar o projeto. Configure as variáveis de ambiente na hospedagem escolhida.

O repositório público é [LucasDavid173/WeDoArch](https://github.com/LucasDavid173/WeDoArch). A configuração de build para o Netlify está em `netlify.toml`, com Node.js 22 em `.nvmrc`. O passo a passo de publicação e as variáveis de ambiente estão em [docs/DEPLOY_NETLIFY.md](docs/DEPLOY_NETLIFY.md).

## Páginas e comportamento

| Rota | Conteúdo |
| --- | --- |
| `/` | Hero, apresentação, coleção em destaque, sócias, serviços, jornada e contato |
| `/projetos` | Galeria editorial e filtros por categorias existentes |
| `/projetos/[slug]` | Capa, conceito da seleção, galeria ampliável, créditos, anterior/próximo e CTA |
| `/estudio` | Apresentação do escritório, fotografia oficial das sócias e serviços |
| `/contato` | WhatsApp, Instagram, e-mail e formulário condicionado à integração real |
| `/privacidade` | Dados do formulário, preferência de tema e serviços externos |
| `/api/contato` | Envio real por Resend quando configurado; retorna 503 quando indisponível |
| `/sitemap.xml`, `/robots.txt` | Descoberta e controle de indexação |
| `/opengraph-image` | Arte de compartilhamento social, sem atribuir fotos ilustrativas ao escritório |

Inclui menu mobile com foco contido pelo diálogo nativo, lightbox com setas e Escape, restauração de foco, links semânticos, imagens responsivas via `next/image`, fontes locais via `next/font`, tema claro/escuro com persistência e inicialização antes da pintura, transições de páginas, scroll reveal moderado e respeito a `prefers-reduced-motion`.

### Tipografia e experiência interativa — 14/11/2026

A escala foi ampliada em todas as rotas, incluindo os breakpoints móveis: textos de leitura de 16–18px, navegação e links principais de 16px, campos de formulário de 16px e informações secundárias de 12–14px. O tamanho de 16px nos campos também evita o zoom automático de foco em navegadores móveis.

A referência em vídeo foi analisada por quadros (57,6 segundos). Foram adaptados a apresentação de entrada com a marca, a saída por dissolução, o cabeçalho flutuante ao rolar, as entradas progressivas das seções e as reações do cursor. O conteúdo comercial, a identidade e os números da referência não foram copiados.

- `WelcomeIntro`: apresentação dispensável por botão ou Escape, exibida apenas na primeira entrada da sessão na homepage. A chave `wda-intro-seen` em `sessionStorage` evita repetição. A saída usa uma dissolução linear de 1,6s, sem deslocamento. A entrada do texto da homepage só começa depois de fechar a apresentação. Links diretos a outras rotas abrem o conteúdo sem a apresentação. O botão “Rever apresentação” no rodapé abre a experiência novamente.
- `HeroShowcase`: cinco cenas de arquitetura em vídeo, com dissolução linear de 1,8s, setas por botão/teclado, indicadores em pontos e movimento sutil de rolagem amortecido. A navegação entre cenas é manual; cada vídeo repete continuamente e recebe URL somente ao ser selecionado. Não há numeração decorativa, selo nem crédito sobre o vídeo.
- `AmbientSequence`: a apresentação inicial percorre os cinco vídeos automaticamente, com dissoluções de 1,8s. Somente a cena ativa reproduz. O avanço acompanha o tempo real do vídeo e para junto com a reprodução quando a aba ou apresentação ficam ocultas.
- `ExperienceEffects`: aro discreto que acompanha o mouse, mantendo o cursor normal. O aro não aparece em telas de toque nem em campos de formulário. A barra de progresso foi removida para manter a interface sem indicadores de rolagem.
- `Reveal`: utiliza `IntersectionObserver` para preparar os elementos abaixo da tela e revelar cada um ao entrar na área de leitura. A opacidade vai de 0 a 1 linearmente durante dois segundos, sem deslocamento. Cards, serviços, fotografias, textos e etapas têm entradas separadas e pequenos intervalos. A revelação acontece uma vez e não altera o espaço do layout. Foco de teclado, movimento reduzido e impressão mostram o conteúdo imediatamente. Sem JavaScript, o HTML permanece visível.
- `src/app/experience.css`: estilos das interações, separados da escala de tipografia em `globals.css`.

O movimento reduzido elimina as transições de apresentação e o parallax e oculta o aro. Os efeitos não exigem áudio e não capturam dados de navegação. O vídeo de referência e os quadros de análise não fazem parte dos arquivos públicos do site.

### Botões e rolagem — experiência 2

Os controles usam `src/components/ui/button.tsx`, composto com [Radix Slot](https://www.radix-ui.com/primitives/docs/utilities/slot). As ações principais são pílulas, os controles de ícone são circulares e a entrada usa uma variante em tom quente. A composição `asChild` preserva os links nativos, e botões mantêm foco, teclado e estado desabilitado. `src/app/controls.css` concentra as variantes e interações.

A apresentação não exibe mais o “X”; o botão “Explorar o site”, o link direto para projetos e Escape continuam permitindo sair. Menu e lightbox preservam controles de fechar circulares.

As barras de rolagem ficam **sempre invisíveis**, inclusive durante o uso, por `scrollbar-width: none` e `::-webkit-scrollbar`. O `overflow` dos conteúdos não foi removido: mouse, teclado, gestos de toque e rolagem dentro de diálogos continuam nativos. O fundo permanece bloqueado somente enquanto um diálogo está aberto.

As numerações “01/02” foram retiradas de títulos, serviços, cards e menu mobile. Na galeria ampliada, a posição usa a descrição funcional “Foto 1 de 2”. Quantidades reais dos filtros e contatos continuam disponíveis.

As imagens, retratos, capas e vídeos usam cantos arredondados de 32px no desktop e 24px no celular. O recorte fica no contêiner das mídias e permanece durante zoom e dissoluções entre cenas. A galeria ampliada mantém a fotografia inteira dentro desses cantos. O cabeçalho flutuante usa formato de cápsula em ambos os estados da rolagem; o painel das sócias acompanha as curvas das imagens.

### Ambiente em movimento

`AmbientFilm` utiliza cinco filmagens reais de arquitetura, sob a [licença Pexels](https://www.pexels.com/license/), que permite uso em websites sem atribuição obrigatória. Os vídeos compõem a ambientação da apresentação e do hero, independentemente dos registros do portfólio. Não há selo “ilustrativo”, nome de autor ou link de crédito renderizados nesses componentes. Fontes, autoria e licença permanecem documentadas nos arquivos do projeto.

- `public/videos/arquitetura-{interior,escada,fachada,cozinha,estar}.mp4`: cinco versões 1080p, aproximadamente 9,66 MB no total.
- `public/videos/arquitetura-*-mobile.mp4`: cinco versões 720p para celular, aproximadamente 4,00 MB no total; carregadas individualmente conforme a reprodução.
- `public/videos/arquitetura-*-poster.jpg`: imagens estáticas de reserva, extraídas das próprias filmagens.
- `scripts/ambient-film-sources.json` e `public/videos/creditos.json`: origens, autoria e licença dos cinco materiais.
- `src/content/ambient-film.ts`: catálogo de cenas, legendas e caminhos editáveis.
- `scripts/prepare-ambient-video.mjs`: preparação reproduzível com FFmpeg (`FFMPEG_PATH` opcional), remoção de áudio e dissolução entre início/fim para repetição sem corte seco.

O vídeo só recebe `src` quando precisa reproduzir, fica mudo e repete em loop sem botões de reprodução/pausa nem controles nativos. Para automaticamente fora da tela, com aba oculta, em cenas não selecionadas e quando outro diálogo ocupa a tela. Movimento reduzido e economia de dados usam o poster sem iniciar download/reprodução automática. A filmagem é hospedada localmente, sem carregar players ou rastreadores externos.

Não há números comerciais, biografias ou depoimentos inventados. O componente de depoimentos não renderiza enquanto não houver registros autorizados. Não há visita 3D, agendamento ou confirmação fictícia.

## Conteúdo e arquivos principais

- `src/content/site.ts`: dados da empresa, foto das sócias, marca, serviços, etapas da jornada, contatos e depoimentos.
- `src/content/projects.ts`: categorias, seleções, fotografias, créditos e estrutura dos projetos.
- `src/app/globals.css`: sistema visual, cores de ambos os temas, tipografia, layouts e responsividade.
- `src/components/`: marca, cabeçalho, temas, galerias, filtros, serviços, depoimentos, CTAs e formulário reutilizáveis.
- `src/app/`: rotas, metadata, SEO e API.
- `src/lib/contact.ts`: validação compartilhada e disponibilidade do formulário.
- `src/lib/send-contact.ts`: integração real com o provedor de e-mail.
- `public/images/`: imagens locais e materiais oficiais obtidos do canal institucional.
- `scripts/`: preparação opcional das mídias e registro das fontes dos vídeos.
- `docs/ARQUITETURA.md`: organização dos arquivos e limites da limpeza.
- `docs/VALIDATION.md`: histórico de validação anterior à remoção dos testes.

### Materiais oficiais e fontes

Consulta em **13/11/2026**:

- [Instagram fornecido](https://www.instagram.com/we.do.arch/).
- [Bio Site oficial fornecido](https://bio.site/wedoarch): foto das sócias, imagem da marca, link do Instagram e `mailto:wedoarchi@gmail.com`.
- [Link de orçamento apontado pelo Bio Site](https://linktr.ee/we.do.arch): WhatsApp **(84) 99458-3940**, destino `https://api.whatsapp.com/send?phone=5584994583940`. O número diverge do cadastro citado no briefing; o site usa o canal institucional.
- Foto original das sócias: `https://media.bio.site/sites/6E769654-536A-4AE8-A6D8-3E7D8215486E/gPKoDYoam9dwgPFgHdP7rX.png`.
- Imagem original da marca: `https://media.bio.site/sites/6E769654-536A-4AE8-A6D8-3E7D8215486E/7MUiznrsvbwmRNCCtVgTEV.png`.

A foto das sócias foi utilizada sem modificar os rostos nem inventar nomes ou qualificações. O componente `FounderPortrait` mantém o formato quadrado e limita a largura para não ampliar excessivamente o original de 550 × 550px. O cabeçalho e rodapé usam `public/brand/wordmark.svg`: uma transcrição vetorial dos pixels das oito letras da marca oficial, sem a moldura da capa, gerada por `scripts/prepare-wordmark.mjs`. O arquivo original permanece intacto; nenhum lettering novo foi inventado. Um arquivo vetorial fornecido pelo escritório continua sendo preferível para a versão final. A interface usa tons modernos de off-white, grafite e verde profundo.

### Fotografias ilustrativas

As seis fotografias de arquitetura/interiores são de banco de imagens, utilizadas para demonstrar o layout. Não são apresentadas como projetos executados ou de autoria da We Do Arch. As coleções têm `demo: true`, os cards/capas são identificados e as páginas explicam a origem. Os ambientes de uma seleção não são apresentados como um único projeto real.

| Arquivo | Fonte original |
| --- | --- |
| `living.jpg` | `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0` |
| `interior.jpg` | `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c` |
| `house.jpg` | `https://images.unsplash.com/photo-1600607687920-4e2a09cf159d` |
| `detail.jpg` | `https://images.unsplash.com/photo-1600210491892-03d54c0aaf87` |
| `bedroom.jpg` | `https://images.unsplash.com/photo-1611892440504-42a792e24d32` |
| `kitchen.jpg` | `https://images.unsplash.com/photo-1556912172-45b7abe8b7e1` |

[Licença Unsplash](https://unsplash.com/license). URLs e créditos também estão nos registros e nas páginas. `scripts/download-assets.mjs` permite baixar novamente as fotografias de demonstração; não precisa executá-lo para iniciar o site.

### Substituir o portfólio

1. Coloque arquivos autorizados em `public/projetos/`. Capturas com interface do Instagram podem ficar em `public/referencias/`, sem usá-las como fotografias finais.
2. Substitua os registros em `projects.ts`: nome confirmado, slug, categoria, texto aprovado, `photos`, alt text e créditos. Remova as coleções de demonstração quando chegarem os projetos oficiais.
3. Use `demo: false` somente para projetos reais autorizados. `location` e `status` são opcionais: não renderizam se não forem informados.
4. Escolha os destaques com `featured: true`. Os filtros exibem apenas categorias com registros.
5. Atualize as cenas da abertura em `src/components/hero-showcase.tsx` e o vídeo em `src/content/ambient-film.ts` com materiais oficiais autorizados. A abertura usa duas áreas, com texto e ambiente separados. Remova os avisos de material ilustrativo somente após a substituição. As fotografias do hero e dos cards usam qualidade 90 no `next/image`; as qualidades aceitas estão em `next.config.ts`.
6. Em `site.ts`, ajuste `demonstration: false` somente depois de substituir todas as imagens de demonstração e aprovar o conteúdo.
7. Defina `NEXT_PUBLIC_SITE_URL` com o domínio real e `SITE_INDEXABLE=true` no ambiente. As páginas `demo: true` continuam com `noindex` e fora do sitemap mesmo assim.

Sem isso, a edição permanece com `noindex` e `robots.txt` bloqueia rastreamento. Isso evita indexar demonstração como portfólio real; não substitui autenticação se uma hospedagem privada for necessária.

### Depoimentos e 3D

Adicione a `testimonials` apenas textos reais com identificação autorizada e `authorized: true`. Não há seção vazia no site público.

O tipo `Project` reserva `model3d: { src, poster }` para materiais GLB/glTF autorizados. Não há dependência Three.js nem viewer fictício. Um futuro módulo de visualização deve ser importado dinamicamente somente após a ação “Explorar em 3D”, com poster estático, controles de órbita, alternativas acessíveis e hotspots fornecidos com o modelo. Até haver materiais apropriados, a experiência imersiva é a galeria fotográfica funcional.

## Habilitar o formulário real

Copie `.env.example` para `.env.local` e configure:

```dotenv
CONTACT_FORM_ENABLED=true
RESEND_API_KEY=sua-chave-no-servidor
CONTACT_FROM=We Do Arch <atendimento@seu-dominio-verificado.com>
CONTACT_TO=email-confirmado-do-escritorio
```

O domínio de `CONTACT_FROM` precisa ser verificado no Resend. Reinicie o servidor após alterar as variáveis. Não coloque chaves em variáveis `NEXT_PUBLIC_*`. O [contrato de envio](https://resend.com/docs/api-reference/emails/send-email) é integrado diretamente por HTTP, sem SDK adicional.

Sem todas as configurações, os campos e o botão permanecem desabilitados e o endpoint retorna **503**. Os links de WhatsApp, Instagram e e-mail funcionam independentemente do formulário.

Quando habilitado, há validação no cliente e servidor, consentimento obrigatório, foco no primeiro erro, honeypot, verificação de origem e tipo de conteúdo, limite de tamanho de requisição, limite de tempo e tratamento de falhas. O sucesso exige resposta 2xx com identificador do provedor e informa apenas que o serviço aceitou a mensagem, sem prometer entrega ou leitura. As mensagens não são gravadas em banco nem nos logs da aplicação. Para publicação com formulário habilitado, configure controle de abuso/rate limit no provedor de hospedagem e confirme o procedimento de retenção das mensagens no e-mail do escritório.

## Verificações disponíveis

```powershell
npm run lint
npm run typecheck
npm run build
```

Os testes automatizados, a configuração Playwright, as dependências exclusivas de teste, as capturas e os arquivos temporários foram removidos na limpeza solicitada. Os comandos `npm test` e `npm run test:e2e` não fazem parte desta cópia. Lint, checagem TypeScript e build continuam disponíveis.

O histórico das verificações anteriores foi preservado em [docs/VALIDATION.md](docs/VALIDATION.md). Ele descreve o que foi executado antes da remoção; não representa uma suíte atualmente disponível. As capturas e os relatórios de navegador citados nesse histórico foram excluídos.

A estrutura atual está em [docs/ARQUITETURA.md](docs/ARQUITETURA.md). `src/` e `public/` mantêm os mesmos arquivos e conteúdo. `.next/` é o build necessário ao servidor de produção; `node_modules/` contém as dependências instaladas. A pasta temporária `.tools/` pode ser recriada apenas se os scripts opcionais de preparação de mídia forem executados. Para preparar vídeos novamente, utilize FFmpeg no `PATH` ou defina `FFMPEG_PATH`; essa ferramenta não é necessária para abrir ou compilar o site com as mídias prontas.

## Materiais pendentes para publicação comercial

- Fotografias originais autorizadas e dados aprovados de cada projeto.
- Logo vetorial completo e manual da marca, se disponíveis.
- Nomes e apresentação das sócias, somente se o escritório desejar publicá-los.
- Escopo e etapas dos serviços aprovados, sem prometer acompanhamento não contratado.
- Depoimentos reais e suas autorizações, caso a seção seja desejada.
- Domínio final, hospedagem e aprovação dos textos institucionais e de privacidade.
- Credenciais do serviço de e-mail apenas se o formulário for utilizado.
- Modelos GLB/glTF e dados dos ambientes, apenas para uma futura experiência 3D.
