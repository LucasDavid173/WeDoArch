# Análise técnica — We Do Arch

Data da análise: 14 de novembro de 2026.

## 1. Objetivo e limites

Este documento descreve a implementação local do website da We Do Arch e avalia sua arquitetura, tecnologias, recursos, complexidade e estágio de preparação para publicação comercial. Foi elaborado a partir da leitura dos arquivos do projeto, das versões registradas em `package-lock.json`, da resposta HTTP da página de contato e do histórico documentado de validação.

A avaliação de nível profissional e complexidade é uma interpretação técnica do escopo. Não é certificação de qualidade, auditoria independente de segurança ou medição de desempenho. Não foram atribuídas notas Lighthouse nem resultados de testes que não tenham sido executados.

O projeto está funcional em ambiente local. Publicação comercial, domínio, HTTPS, entrega real de e-mail e desempenho em hospedagem pública ainda precisam de validação própria. Endereços locais do computador não permitem que outro ChatGPT visite o site pela internet.

## 2. Classificação geral

O projeto é um site institucional personalizado, com portfólio e experiência multimídia, de complexidade geral intermediária. A maior elaboração técnica está no frontend: composição visual, animações, vídeos, responsividade e interação acessível. O backend é pequeno, concentrado na integração de contato por e-mail.

A base técnica é compatível com um projeto profissional desse porte. O estágio atual é de preparação para publicação comercial, com conteúdo demonstrativo no portfólio e algumas integrações ainda desativadas.

## 3. Tecnologias e uso real

As versões abaixo correspondem ao arquivo de dependências instalado na data da análise. Os intervalos de versão declarados em `package.json` podem ser diferentes.

| Tecnologia | Versão registrada | Uso no projeto |
| --- | --- | --- |
| Next.js | 16.4.6 | App Router, páginas, renderização, imagens, metadata e API |
| React / React DOM | 19.3.1 | Componentes e comportamento da interface |
| TypeScript | 5.9.3 | Tipagem de componentes, conteúdos e formulário |
| Tailwind CSS | 4.3.5 | Infraestrutura de estilos; a maior parte da composição visual usa CSS próprio |
| Motion | 12.43.0 | Dissoluções, movimento associado à rolagem e acompanhamento do cursor |
| Radix Slot | 1.5.0 | Composição dos botões e preservação de links e elementos nativos |
| Lucide React | 0.577.0 | Ícones |
| ESLint | 9.39.5 | Verificação estática de código |
| DM Sans / Cormorant Garamond | Pacotes de fontes 5.3.0 | Tipografia local de leitura e títulos |
| FFmpeg | Ferramenta externa de preparação | Compressão, redimensionamento e montagem dos vídeos |
| Resend | Integração por HTTP, sem SDK dedicado | Envio de mensagens do formulário quando configurado |

O uso de Radix está restrito ao utilitário Slot; não há uma biblioteca completa de telas prontas. Os componentes e o desenho visual são próprios. FFmpeg é utilizado na preparação das mídias, não em cada visita ao site. As mídias prontas já estão no diretório público.

## 4. Organização e arquitetura

Foram identificados 43 arquivos em `src/` e 20 componentes React. A divisão principal é:

```text
src/
  app/          Páginas, rotas, API, estilos e metadata
  components/   Elementos reutilizáveis da interface
  content/      Dados do escritório, coleções e catálogo dos vídeos
  lib/          Validação, envio de e-mail e controle de foco
public/
  brand/        Marca vetorial utilizada na interface
  images/       Fotografias e referências da marca
  videos/       Cinco cenas, versões mobile, posters e licenças
scripts/        Preparação opcional de mídias
docs/           Documentação e histórico de validação
```

O site combina componentes renderizados no servidor com componentes interativos executados no navegador. A estrutura e os conteúdos das páginas ficam no Next.js; filtros, galeria, tema e controle de vídeos utilizam recursos do navegador.

As páginas individuais das coleções usam `generateStaticParams`. A página de contato é explicitamente dinâmica para considerar configuração do servidor e parâmetros de navegação. A API de contato utiliza runtime Node.js.

Os dados do portfólio ficam em arquivos TypeScript. Atualizá-los exige editar o conteúdo e gerar uma nova versão. Não foi encontrado CMS ou painel administrativo conectado. Não há banco de dados ou autenticação de usuários na implementação analisada.

Essa organização é adequada ao escopo atual. Uma eventual necessidade de edição frequente por pessoas sem acesso ao código justificaria avaliar um CMS; isso seria uma evolução de produto, não um recurso já entregue.

## 5. Páginas e recursos implementados

Existem nove páginas públicas: início, projetos, estúdio, contato, privacidade e quatro páginas individuais das coleções. A contagem não inclui a API, as rotas técnicas de SEO ou a página de erro.

Os recursos implementados incluem:

- Portfólio com categorias disponíveis, filtros e contagem de resultados.
- Páginas individuais com conceito, fotografias e navegação anterior/próximo.
- Galeria ampliada com setas, Escape e restauração do foco.
- Menu mobile com diálogo nativo.
- Tema claro e escuro com preferência em `localStorage`.
- Links institucionais de WhatsApp, Instagram e e-mail.
- Apresentação inicial exibida uma vez por sessão, controlada por `sessionStorage`, com opção de rever.
- Cinco cenas de arquitetura na apresentação e na abertura da homepage.
- Cabeçalho flutuante em formato de cápsula após rolagem.
- Revelação gradual dos elementos por opacidade.
- Movimento discreto associado à rolagem e efeito de acompanhamento do cursor em dispositivos compatíveis.
- Imagens, vídeos e contêineres com cantos arredondados.
- Tratamento de conteúdo inexistente e erros de página.

O componente de depoimentos está preparado, mas permanece oculto porque a lista de registros está vazia. Não há depoimentos publicados por essa implementação.

As quatro coleções do portfólio são demonstrativas, conforme os dados `demo: true`. A presença dessas páginas não comprova autoria ou execução dos ambientes pelo escritório.

## 6. Animações e controle de mídia

A apresentação inicial alterna automaticamente entre os cinco vídeos com dissoluções. Na homepage, a troca entre cenas é manual pelas setas ou pelo teclado. Cada vídeo selecionado repete continuamente.

As dissoluções entre cenas duram aproximadamente 1,8 segundo. A saída da apresentação utiliza 1,6 segundo. A revelação dos elementos ao rolar usa opacidade progressiva por dois segundos, com pequenos intervalos entre elementos.

O controle de mídia considera:

1. A cena selecionada.
2. A presença do vídeo na área visível.
3. A visibilidade da aba.
4. A abertura da apresentação ou de outro diálogo.
5. A preferência por redução de movimento.
6. A indicação de economia de dados, quando suportada pelo navegador.

Os vídeos recebem `src` apenas quando precisam reproduzir e param quando deixam de estar ativos. O código usa `IntersectionObserver`, `MutationObserver`, eventos de visibilidade, estados React e Motion. Essa coordenação de ciclos de vida é uma das partes mais elaboradas do frontend.

Os vídeos são arquivos MP4 reproduzidos pelo navegador. Não há visualizador de modelos 3D, modelagem de ambientes em tempo real ou geração de vídeo durante a visita. Existe somente um campo reservado nos dados para eventual integração futura com modelos GLB/glTF.

## 7. Preparação das mídias e desempenho

Há cinco filmagens distintas, com versões 1080p para desktop, 720p para celular e imagens estáticas de reserva.

| Conjunto dos cinco arquivos | Tamanho aproximado |
| --- | --- |
| Versões desktop | 9,66 MB |
| Versões mobile | 4,00 MB |

Esses valores são a soma dos arquivos de cada conjunto, não o volume obrigatoriamente transferido ao abrir uma página. As cenas são carregadas conforme sua utilização.

A preparação com FFmpeg inclui recorte, redimensionamento, remoção de áudio, câmera lenta quando necessária e dissolução para repetição. As origens e licenças ficam em `scripts/ambient-film-sources.json` e `public/videos/creditos.json`. Os créditos não são renderizados sobre a abertura.

As fotografias utilizam `next/image`, com suporte configurado a AVIF e WebP. As fontes são locais. Essas decisões ajudam a controlar dependências externas e o peso de carregamento, mas não comprovam uma nota de desempenho.

Ainda precisam ser medidos LCP, INP e CLS, além de consumo de dados, fluidez e uso de memória em celulares reais e na hospedagem final. Não houve medição Lighthouse nesta análise. Também seria útil observar quanto as transições prolongadas influenciam a percepção de leitura e rapidez.

## 8. Backend e formulário

A rota `POST /api/contato` contém:

- Validação compartilhada com o frontend.
- Verificação de origem e tipo de conteúdo.
- Leitura limitada a aproximadamente 24 KB.
- Tratamento de JSON inválido.
- Campo oculto para identificar preenchimentos automatizados.
- Consentimento obrigatório.
- Limites de tempo e tratamento de falhas.
- Integração com a API de e-mail do Resend.
- Confirmação de sucesso condicionada a resposta válida com identificador do provedor.

O formulário está desativado no ambiente analisado, confirmado na página HTTP. A ativação exige `CONTACT_FORM_ENABLED`, `RESEND_API_KEY`, `CONTACT_FROM` e `CONTACT_TO`, além de remetente apropriado e validação real de envio. Nenhuma credencial está reproduzida neste documento.

O sistema não mantém banco próprio de mensagens. WhatsApp, Instagram e e-mail são links para canais externos; não há implementação própria de chat ou CRM.

## 9. Acessibilidade e experiência de uso

Há cuidados implementados de semântica, rótulos de campos, indicação de erros, foco no primeiro campo inválido, anúncios de estado, navegação por teclado, contenção e restauração de foco em diálogos e link para pular ao conteúdo.

O código respeita a preferência de redução de movimento. Com essa preferência, as mídias automáticas permanecem estáticas e os efeitos visuais são reduzidos. Conteúdos preparados para revelação também ficam visíveis ao receber foco.

Os vídeos contínuos não possuem controle visível de pausa, por decisão de interface. Essa escolha precisa ser avaliada antes de declarar conformidade completa com acessibilidade. A WCAG trata de mecanismos de controle para movimento automático apresentado em paralelo a outros conteúdos. O respeito à preferência do sistema, isoladamente, não constitui uma auditoria completa.

As barras de rolagem estão ocultas conforme a preferência de interface, preservando rolagem por mouse, toque e teclado. A percepção de continuidade do conteúdo ainda pode ser avaliada com usuários.

## 10. Segurança e preparação operacional

Foram identificadas validação no servidor, credenciais de e-mail mantidas no ambiente do servidor, limite de requisição e cabeçalhos `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`.

Esses mecanismos são proteções concretas, mas não equivalem a uma auditoria de segurança. Não foi identificado mecanismo próprio de limitação da frequência de envios. A ativação pública do formulário exige definir proteção contra abuso e conferir o comportamento na infraestrutura final.

Domínio, HTTPS, publicação, monitoramento e operação contínua ainda precisam de configuração e validação. A execução atual é local, com acesso pela rede Wi-Fi. Não foi identificado pipeline de CI/CD nesta pasta.

Na conferência pós-limpeza documentada, `npm audit --omit=dev` não reportou vulnerabilidades de produção. Isso descreve uma verificação pontual das dependências e não garante ausência de falhas na aplicação ou na infraestrutura.

## 11. SEO e conteúdo

O site contém metadata por página, títulos e descrições, canonical, Open Graph, imagem de compartilhamento, dados estruturados da organização, sitemap e robots.txt.

A indexação permanece bloqueada por configuração de apresentação e pelos registros demonstrativos. Isso foi confirmado na resposta HTTP analisada. Haver estrutura de SEO não significa que o site esteja indexado ou posicionado no Google.

Antes de publicar comercialmente, é necessário aprovar o conteúdo, substituir o portfólio demonstrativo por materiais reais autorizados, definir o domínio e revisar as configurações de indexação.

## 12. Manutenção e qualidade do código

A separação entre conteúdo, componentes e utilitários favorece manutenção. TypeScript está em modo estrito. Lint e build continuam disponíveis.

Há oportunidades para padronizar a formatação dos componentes JSX e consolidar seletores e sobrescritas entre os três arquivos CSS. Isso facilitaria futuras alterações e reduziria o esforço para entender a ordem de aplicação dos estilos.

Os testes automatizados e suas dependências foram removidos a pedido do usuário. A suíte anterior não está disponível nesta cópia. O histórico documenta verificações anteriores, mas não permite afirmar cobertura automatizada atual.

A conferência após a limpeza registrou:

- 68 arquivos de `src/` e `public/` com hashes SHA-256 preservados.
- Lint, TypeScript e build de produção aprovados.
- Nove páginas e 25 arquivos públicos respondendo HTTP 200 pela rede local.
- Imagem otimizada válida e resposta 404 para endereço inexistente.

Essas verificações têm alcance limitado e não substituem testes de regressão, testes manuais completos ou auditorias em outros navegadores.

## 13. Avaliação de nível e complexidade

| Dimensão | Avaliação interpretativa |
| --- | --- |
| Design e interação | Intermediário a avançado dentro de sites institucionais |
| Frontend | Intermediário, com recursos de mídia e animação mais elaborados |
| Backend | Básico a intermediário, com uma integração externa |
| Gestão de dados | Simples, baseada em arquivos |
| Complexidade geral | Intermediária |
| Maturidade atual | Versão funcional em preparação para publicação comercial |

Um desenvolvedor frontend pleno com domínio de React, Next.js, CSS responsivo e integração de APIs pode desenvolver esse escopo com autonomia. Um profissional full-stack pleno também é compatível com a necessidade atual.

A participação de um profissional sênior agrega valor sobretudo em decisões de desempenho, acessibilidade, segurança, manutenção e publicação. A utilização de bibliotecas específicas, por si só, não define senioridade. O tamanho dos arquivos e a quantidade de linhas também não determinam o nível profissional.

A descrição comercial sugerida é: “site institucional personalizado com portfólio, experiência multimídia e integração de contato”, explicitando que a ativação do formulário e a publicação definitiva ainda dependem de finalização.

Não foi estimado prazo ou preço. Esses valores dependem de conteúdo, revisões, infraestrutura, responsabilidades e critérios de aceite que ainda precisam ser definidos.

## 14. Prioridades para evolução

1. Aprovar conteúdo e materiais reais do portfólio.
2. Definir domínio e hospedagem com HTTPS.
3. Configurar e validar o envio real de contato, se o formulário for ativado.
4. Definir proteção contra abuso do formulário e monitoramento operacional.
5. Medir desempenho e acessibilidade na infraestrutura final e em celulares reais.
6. Avaliar um CMS apenas se houver necessidade de edição frequente sem acesso ao código.
7. Definir como verificar regressões nas próximas mudanças, considerando a remoção da suíte anterior.

Essas prioridades são sugestões de planejamento; não foram implementadas durante a elaboração deste relatório.

## 15. Evidências e referências

Arquivos principais para conferir as afirmações:

- `package.json` e `package-lock.json`: tecnologias e versões.
- `next.config.ts`: imagens e cabeçalhos.
- `src/app/layout.tsx`: estrutura global, fontes, tema e metadata.
- `src/app/projetos/[slug]/page.tsx`: geração das páginas e metadata das coleções.
- `src/components/ambient-film.tsx`: carregamento e reprodução de vídeos.
- `src/components/hero-showcase.tsx` e `welcome-intro.tsx`: cenas e apresentação.
- `src/components/reveal.tsx`: revelação por rolagem.
- `src/components/project-gallery.tsx` e `project-filters.tsx`: galeria e filtros.
- `src/components/contact-form.tsx`, `src/lib/contact.ts`, `src/lib/send-contact.ts` e `src/app/api/contato/route.ts`: contato e envio.
- `src/content/site.ts` e `src/content/projects.ts`: dados e estado demonstrativo.
- `src/app/robots.ts` e `sitemap.ts`: indexação e descoberta.
- `docs/VALIDATION.md`: histórico e limites das verificações.

Referências primárias consultadas:

- Next.js — Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- W3C — Understanding SC 2.2.2: Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html

## 16. Sugestão de pedido para outra análise

> Analise este relatório técnico sobre o site We Do Arch. Separe fatos descritos, avaliações subjetivas e pontos que dependem de comprovação no código. Avalie a arquitetura, o uso das tecnologias, a complexidade real, o nível profissional necessário e o estágio de preparação para produção. Identifique eventuais exageros, lacunas e prioridades. Diferencie recursos implementados, preparados e ausentes. Não considere o formulário como ativo nem a suíte de testes como disponível. Não presuma notas Lighthouse, conformidade WCAG ou funcionamento em produção. Se receber o pacote de código, confira as afirmações diretamente nos arquivos e cite as evidências. Se receber apenas o relatório, esclareça os limites dessa avaliação.

## 17. Pacote opcional para revisão do código

O arquivo `WE_DO_ARCH_REVISAO_TECNICA.zip`, disponibilizado junto deste relatório, reúne o código-fonte, configurações, dependências declaradas, scripts e documentação. Ele permite uma análise mais independente do que apenas ler esta avaliação.

O pacote exclui arquivos `.env`, credenciais locais, logs, dependências instaladas, build, caches e arquivos pesados de fotografia e vídeo. Os caminhos e metadados das mídias foram preservados para contextualizar o código. O ZIP é um pacote de revisão, não uma distribuição pronta para executar com todas as mídias. A ausência de um arquivo de imagem ou vídeo no ZIP não significa que ele esteja ausente no projeto original.
