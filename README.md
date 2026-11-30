# Portfólio — Maria Luiza Dantas Marques

Site estático em Vue 3, TypeScript, Vite e Tailwind CSS. Não requer backend.

## Execução local

Requisitos: Node.js 20.19+ ou 22.12+ e npm.

```sh
npm install
npm run dev
```

Abra o endereço exibido no terminal. Para verificar o projeto:

```sh
npm run typecheck
npm run lint
npm run build
npm run dev -- --host 127.0.0.1
```

## Publicações e imagens

Os metadados e os links estão em `src/data/portfolio.ts`. As 19 publicações são apresentadas na ordem cadastrada. Sem imagem local, cada item exibe um acesso à publicação original.

Adicione os arquivos originais nas pastas abaixo, com o identificador da publicação seguido pelo número do slide:

```text
src/assets/portfolio/sindigas/sdg-01-01.webp
src/assets/portfolio/sindigas/sdg-01-02.webp
src/assets/portfolio/sindigas/sdg-02-01.jpg
src/assets/portfolio/biodiesel/bio-01-01.webp
src/assets/portfolio/biodiesel/bio-01-02.png
```

São aceitos `.webp`, `.jpg`, `.jpeg` e `.png`. O primeiro slide é a capa; os demais são ordenados numericamente. Reinicie o servidor de desenvolvimento se um arquivo recém-adicionado não aparecer. O Vite inclui os arquivos automaticamente no próximo build. A proporção original é preservada. Os textos alternativos padrão são gerados a partir do cliente e identificador: ajuste a função `publication` em `src/data/portfolio.ts` para descrições específicas quando o conteúdo das peças estiver disponível.

Ao abrir uma imagem, use as setas laterais para os slides e os controles inferiores para trocar de publicação. As setas do teclado e o gesto horizontal navegam os slides quando houver mais de um; caso contrário, navegam as publicações. Escape fecha o diálogo.

## Card Generator e contatos

Coloque screenshots em `src/assets/portfolio/card-generator/`, com nomes ordenáveis como `01-interface.webp`, `02-fluxo.png` e `03-card.jpg`. A primeira será a imagem de capa do vídeo ou a imagem principal quando não houver vídeo; as demais aparecem na galeria. O primeiro vídeo `.mp4` ou `.webm` na mesma pasta aparece na apresentação principal com controles; vídeos adicionais aparecem na galeria. Use arquivos otimizados e sem informações sensíveis.

Em `src/data/portfolio.ts`, preencha `cardGenerator.links.tool`, `demo` e `source` com URLs reais. Campos vazios não geram botões. Também é possível editar os textos do case e as áreas de atuação nesse arquivo. Configure `contact.linkedin` e `contact.email` com os dados profissionais; os links só aparecem quando preenchidos.

## Compartilhamento e publicação

Para uma imagem de compartilhamento, adicione um arquivo otimizado em `public/` e inclua as tags `og:image` e `twitter:image` em `index.html` com a URL **absoluta** definitiva da imagem. O título, a descrição e as demais tags já estão configurados.

Execute `npm run build` e publique o conteúdo de `dist/` em qualquer hospedagem estática. No Cloudflare Pages, use `npm run build` como comando e `dist` como diretório de saída. No GitHub Pages em um repositório de projeto, configure o build com o caminho do repositório, por exemplo:

```sh
BASE_PATH=/nome-do-repositorio/ npm run build
```

Publique `dist/` usando o fluxo de deploy escolhido para o GitHub Pages. Para domínio próprio ou hospedagem na raiz, mantenha o padrão `/`. As seções são acessíveis pelas âncoras `#sindigas`, `#biodiesel` e `#card-generator`.

## Conteúdo pendente

- Imagens reais das publicações, incluindo os slides de carrosséis e textos alternativos específicos.
- Capturas e, se desejado, vídeo do Card Generator.
- Links reais da ferramenta, demonstração, código-fonte, LinkedIn e e-mail profissional.
- Imagem e URL definitiva de compartilhamento.
