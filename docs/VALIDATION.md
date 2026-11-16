# Validação — We Do Arch

> Registro histórico preservado na limpeza de 14/11/2026. Os testes, a configuração e as dependências Playwright, capturas e relatórios citados abaixo foram removidos a pedido do usuário. Os resultados descrevem execuções anteriores à limpeza e não indicam uma suíte disponível nesta cópia.

Validação atualizada em **14 de novembro de 2026**, em Windows / Node.js 22.13.1, usando o build de produção Next.js 16.4.6 e Chromium do Playwright.

| Verificação | Resultado |
| --- | --- |
| `npm run lint` | Aprovado, sem erros e sem avisos |
| `npm run typecheck` | Aprovado |
| `npm test` | 4 testes aprovados |
| `npm run build` | Aprovado; páginas estáticas, detalhes pré-renderizados e rotas de servidor gerados |
| `npm run test:e2e` | 15 cenários aprovados, incluindo opacidade progressiva, cinco vídeos, sequência automática da apresentação e barras invisíveis |
| `npm audit --omit=dev` | 0 vulnerabilidades reportadas na checagem de 14/11/2026, após adicionar Radix Slot |

## Cobertura observada

Revisão de bordas arredondadas: build de produção aprovado e **6 cenários existentes reexecutados com sucesso**, cobrindo vídeos, sequência da apresentação, galeria com teclado, 126 combinações de largura/tema, composição e capturas. A suite completa de 15 cenários da revisão anterior consta na tabela acima. Inspeção visual adicional na prévia local em 1366 e 390px confirmou o cabeçalho em cápsula, cantos preservados durante a dissolução e na interação dos cards, e fotografias ampliadas mantendo a proporção original. Capturas `bordas-projetos-*`, `bordas-transicao-*` e `bordas-galeria-*` em `artifacts/screenshots/`; medidas em `artifacts/rounded-layout.json`.

- **9 páginas verificadas**: início, projetos, estúdio, contato, privacidade e as 4 seleções de demonstração. Todas responderam 200 e tinham um único título h1.
- Links internos encontrados nessas páginas responderam 200. Um slug inexistente respondeu 404.
- Imagens visíveis carregaram com dimensões naturais válidas, incluindo imagens abaixo da dobra. A imagem do lightbox também foi verificada depois de abrir o diálogo.
- Metadata, canonical, `noindex`, sitemap, robots e imagem Open Graph foram verificados. Não houve exceções de JavaScript de página no percurso das rotas.
- Filtro de quartos, contagem de resultados, abertura de detalhe e retorno à coleção funcionaram.
- Galeria: ampliação, avanço e retorno pelas setas, ciclo entre primeira e última foto, fechamento com Escape e restauração de foco funcionaram.
- Menu mobile: foco circula dentro dos controles, Escape devolve foco ao acionador e a navegação por link fecha o menu.
- Tema: respeita o sistema no primeiro acesso, alterna pelo botão e persiste após recarregar.
- **126 combinações de página, largura e tema** verificadas sem overflow horizontal: 9 páginas × 7 larguras × 2 temas. Larguras: 320, 375, 390, 430, 768, 1024 e 1440px.
- Composição de notebook em **1366 × 640px**: texto e fotografia da abertura não se sobrepõem; as duas imagens em destaque começam na mesma linha e mantêm alturas iguais. Os retratos da homepage e do estúdio preservam a proporção original e não ultrapassam as dimensões naturais do arquivo.
- **15 auditorias axe** com regras WCAG A/AA selecionadas: 6 páginas em cada tema, lightbox, menu mobile e apresentação inicial. Nenhuma violação automatizada encontrada.
- Formulário, links de rodapé e dados de contato foram medidos em 375 e 1366px com fonte de pelo menos **16px**. As informações secundárias usam 12–14px.
- Apresentação inicial: abertura, botão de entrada, foco no conteúdo após dispensar, persistência por sessão, reabertura pelo rodapé e fechamento com Escape verificados com redução de movimento.
- Troca de vídeos na abertura por botões e teclado, ciclo entre as cinco cenas e ativação do cabeçalho flutuante após rolar foram verificados.
- Mouse, PageDown/Home e gestos de toque continuaram deslocando a página com as barras ocultas. Em um menu de altura reduzida, a rolagem interna funcionou sem deslocar o fundo. Estilos de ocultação padrão e WebKit foram conferidos.
- Botões Radix em pílula e controles circulares mantiveram links, ref de foco, estado desabilitado e teclado. A apresentação não possui mais “X”; o botão de entrada, o link para projetos e Escape permitem dispensá-la.
- Entrada por rolagem testada com movimento normal: card inicialmente oculto fora da tela, opacidade crescente medida em três momentos durante a dissolução linear de dois segundos e opacidade final igual a 1. O card não volta a se ocultar ao retornar ao topo. Foco por teclado revela o elemento imediatamente.
- Cinco vídeos de arquitetura residencial: cinco URLs distintas, avanço real do tempo de reprodução, áudio mudo, loop contínuo, ausência de controles manuais e interrupção ao mudar de cena verificados no navegador. Uma cena não selecionada permaneceu sem `src` até ser ativada. Com movimento reduzido, os cinco vídeos ficam sem URL atribuída, evitando download automático.
- Apresentação automática: primeira troca observada durante a reprodução real; avanço até as outras quatro cenas e retorno à primeira verificados antecipando o final dos clips restantes. A apresentação fechada mantém todos os seus vídeos pausados. A homepage mantém seleção manual pelas setas.
- Interior com pé-direito alto, escada, fachada, cozinha integrada e sala de estar, hospedados localmente com versões 1080p e 720p. Os cinco arquivos totalizam aproximadamente 9,66 MB no desktop e 4,00 MB no celular, com carregamento por cena. Origem e licença Pexels, sem atribuição obrigatória, estão em `scripts/ambient-film-sources.json` e `public/videos/creditos.json`.
- Ausência de selos “ilustrativo”, nomes de autores e links Pexels na apresentação e no hero verificada nos testes. Os vídeos são ambientação da abertura e não foram adicionados aos registros de projetos do portfólio.
- Mudança para movimento reduzido torna os elementos preparados imediatamente visíveis. Em contexto sem JavaScript, cards e links permaneceram visíveis e legíveis.
- A homepage foi verificada sem os prefixos decorativos “01/02”. Galerias usam a descrição “Foto 1 de 2”, com setas e restauração de foco preservadas.
- O formulário indisponível manteve os campos e envio desabilitados; a API respondeu 503. Links de WhatsApp e e-mail apontaram aos contatos institucionais confirmados.
- Validação de campos, consentimento estrito, origem, JSON inválido, tamanho máximo, honeypot, resposta sem identificador, falha de rede e falha do provedor foram testados. A confirmação só ocorreu com o aceite 2xx e identificador do transporte isolado.

## Capturas e inspeção visual

Arquivos em `artifacts/screenshots/`:

- `home-desktop.png` — 1440px, tema claro.
- `home-laptop.png` — 1366 × 640px, tema claro, próximo ao formato das capturas enviadas pelo usuário.
- `home-mobile.png` — 390px, tema claro.
- `home-dark.png` — 1440px, tema escuro.
- `portfolio-desktop.png` — 1440px, tema claro.
- `estudio-mobile.png` — 390px, tema claro.
- `contato-mobile.png` — 390px, tema escuro.
- `contato-desktop.png` — 1366px, com a tipografia ampliada do formulário e rodapé.
- `apresentacao.png` — entrada com a marca e o convite para explorar o site.
- `ambiente-video-1366.png` e `ambiente-video-390.png` — apresentação com o vídeo em reprodução, em desktop e celular.
- `arquitetura-hero-1366.png` e `arquitetura-hero-390.png` — nova cena arquitetônica em reprodução na abertura da homepage, sem controles sobrepostos.
- `arquitetura-cena-{2,3,4,5}-{1366,390}.png` — demais cenas de arquitetura em desktop e celular.

As capturas com vídeo foram atualizadas. A verificação adicional na prévia da porta 3000 confirmou reprodução dos cinco materiais em 1920 × 1080px no desktop e 1280 × 720px no celular, duração de aproximadamente oito segundos por cena, nenhum controle manual, pausa automática ao fechar a apresentação e ausência de overflow ou exceções de página. Evidências em `artifacts/ambient-playback.json`.

As capturas da apresentação, contato desktop e homepage mobile foram abertas para inspeção visual após o aumento das fontes. A análise do vídeo de referência utilizou decodificação MP4 completa e quadros distribuídos ao longo de 57,6 segundos. O vídeo e os quadros permanecem fora dos arquivos públicos. Foram adaptados efeitos de entrada, navegação flutuante, revelação ao rolar e reação ao cursor, mantendo a identidade e o conteúdo da We Do Arch.

## Limites da validação

- Auditorias automatizadas não substituem avaliação humana completa de acessibilidade e uso com leitores de tela.
- Os testes de navegador usam Chromium; Safari/iOS e Firefox não foram executados.
- Não houve medição Lighthouse nesta sessão; não são atribuídas notas presumidas de desempenho ou SEO. O bloqueio de indexação da demonstração é intencional.
- Nenhum e-mail, mensagem de WhatsApp ou contato com terceiros foi enviado. A integração de e-mail foi verificada com transporte isolado. Um envio de aceitação deve ser feito com as credenciais e o destinatário autorizados antes de ativar o formulário em produção.
- Não houve publicação, configuração de domínio ou teste de infraestrutura de hospedagem.
- Os materiais oficiais de projetos ainda não foram fornecidos. A demonstração não representa o portfólio real do escritório.

## Verificações após a limpeza

Consulte `README.md`. Os comandos disponíveis são `npm run lint`, `npm run typecheck` e `npm run build`. Para conferir o funcionamento, inicie o servidor e navegue pelas páginas e mídias. A suíte e o relatório Playwright mencionados no histórico não estão mais presentes.

Conferência executada após a limpeza de 14/11/2026:

- Os 68 arquivos de `src/` e `public/` mantiveram nomes, tamanhos e hashes SHA-256 idênticos aos registrados antes da limpeza.
- Lint, checagem TypeScript e build de produção aprovados após remover os testes e suas dependências.
- Nove páginas e 25 arquivos públicos responderam HTTP 200 pelo endereço da rede local; um endereço inexistente respondeu 404.
- A otimização de imagens do Next.js respondeu com uma imagem JPEG válida, confirmando o funcionamento do processamento de mídia.
- `npm audit --omit=dev` não reportou vulnerabilidades de produção. Não foram aplicadas atualizações gerais de dependências.
- Testes e seus comandos não estão disponíveis. Esta conferência usou integridade de arquivos, ferramentas de compilação e requisições HTTP, sem recriar a suíte removida.

Foram removidos aproximadamente 1,61 GB em testes, ferramentas de revisão, downloads, capturas e relatórios temporários, além do build antigo regenerado para manter o servidor funcional. Os logs da prévia ficam no diretório temporário do Windows, fora do projeto.
