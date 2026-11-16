# Organização dos arquivos

```text
WeDoArch/
├── src/
│   ├── app/          Rotas Next.js, API, metadata e estilos
│   ├── components/   Componentes da interface
│   ├── content/      Dados do escritório, portfólio e cenas de vídeo
│   └── lib/          Validação de contato, envio e foco de diálogos
├── public/
│   ├── brand/        Marca vetorial utilizada no site
│   ├── images/       Fotografias e referências da marca
│   └── videos/       Cinco cenas, versões mobile, posters e licenças
├── scripts/          Preparação opcional de imagens, marca e vídeos
├── docs/             Organização e histórico de validação
├── README.md         Execução, conteúdo e configuração
├── package.json      Dependências e comandos disponíveis
├── package-lock.json Versões instaladas
└── *.config.*        Configuração das ferramentas do projeto
```

## Limpeza de 14/11/2026

A organização preserva os caminhos convencionais do Next.js. Os arquivos da aplicação em `src/`, as mídias finais em `public/`, os scripts de preparação e as configurações necessárias ao funcionamento foram mantidos. Não houve refatoração dos componentes, estilos, rotas ou lógica do site.

Foram removidos os testes automatizados, a configuração Playwright, dependências exclusivas de teste, relatórios, capturas, ferramentas locais de inspeção, downloads e caches temporários. O documento que ficava em `artifacts/VALIDATION.md` foi preservado em `docs/VALIDATION.md`, identificado como histórico.

## Arquivos gerados

- `node_modules/`: dependências instaladas, necessárias à execução local. Não integra o código versionado.
- `.next/`: build de produção, necessário para `npm start`. Pode ser regenerado com `npm run build`.
- `*.tsbuildinfo`: cache incremental do TypeScript; pode ser regenerado durante as verificações.
- `.tools/`: cache opcional de preparação de mídia, ausente após a limpeza. Os scripts podem recriá-lo; ele não é necessário para executar o site.

Os scripts de vídeo usam os endereços e licenças registrados em `scripts/ambient-film-sources.json`. Para gerar novas versões, é necessário FFmpeg no `PATH` ou em `FFMPEG_PATH`. As mídias prontas continuam em `public/videos/`.

## Comandos mantidos

```powershell
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

Para disponibilizar o build na mesma rede Wi-Fi:

```powershell
npm start -- --hostname 0.0.0.0
```

O endereço a abrir no celular é `http://IP-DO-COMPUTADOR:3000`, usando o IP atual do computador na rede local.
