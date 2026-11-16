# Publicação no Netlify

Repositório: https://github.com/LucasDavid173/WeDoArch

O projeto utiliza Next.js App Router, otimização de imagens e uma rota de API. O Netlify utiliza seu adaptador OpenNext para essas funcionalidades. A preparação do repositório não publica automaticamente o site.

## Importar o repositório

1. No Netlify, escolha criar um projeto a partir de um repositório existente e conecte o GitHub.
2. Selecione `LucasDavid173/WeDoArch` e a branch `main`.
3. Mantenha a raiz do repositório como diretório base.
4. O arquivo `netlify.toml` define o comando `npm run build` e a saída `.next`. A versão principal do Node.js está em `.nvmrc`: `22`.
5. Configure as variáveis abaixo antes de gerar a versão que será disponibilizada.

Não defina `NODE_ENV=production` durante a instalação das dependências de build: TypeScript, Tailwind e outras ferramentas estão em `devDependencies` e precisam ser instaladas para compilar.

## Variáveis de ambiente

| Variável | Configuração |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL HTTPS real do site, por exemplo `https://seu-site.netlify.app`, sem caminho adicional |
| `SITE_INDEXABLE` | `false` enquanto o conteúdo permanecer em apresentação |
| `CONTACT_FORM_ENABLED` | `false` para manter atendimento apenas pelos links institucionais |

Se a URL for conhecida apenas depois da primeira publicação, defina `NEXT_PUBLIC_SITE_URL` e publique novamente para atualizar canonical, sitemap e compartilhamento.

Para ativar o formulário posteriormente, configure também `RESEND_API_KEY`, `CONTACT_FROM` e `CONTACT_TO` no painel do Netlify, valide o remetente e faça um envio real de aceitação autorizado. As credenciais não devem ser inseridas no código, no GitHub ou em variáveis com prefixo `NEXT_PUBLIC_`.

O estado demonstrativo em `src/content/site.ts` e nas coleções também bloqueia indexação. Alterar somente `SITE_INDEXABLE` não transforma a coleção demonstrativa em portfólio oficial. A liberação para mecanismos de busca exige materiais aprovados e revisão dessas marcações.

## O que está versionado

Código, configurações, lockfile, documentação e mídias prontas de `public/`. O Netlify não precisa executar os scripts de preparação de vídeo, baixar as referências originais nem instalar FFmpeg para publicar essas mídias.

Dependências instaladas, build local, caches, logs, arquivos `.env` reais e o ZIP de exportação não são enviados ao GitHub. `.env.example` contém apenas nomes das variáveis e valores de exemplo.

## Conferência após publicar

Abra homepage, portfólio, uma coleção, estúdio e contato. Confira imagens otimizadas, os cinco vídeos em computador e celular, navegação e metadata com o domínio real. Valide o comportamento da API conforme o estado escolhido para o formulário. A compilação local não substitui essa conferência na hospedagem.

## Referências oficiais

- https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/
- https://docs.netlify.com/build/configure-builds/manage-dependencies/
