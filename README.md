# eria_portifas

Portfólio de Éria Alencar, designer multidisciplinar e artista visual. Site de uma página só com abas (Início, Trabalhos, Experimentos, Sobre, Contato), feito em HTML, CSS e JavaScript puro. Não precisa de build nem de instalar nada.

Endereço publicado: **https://eu-eria.github.io/eria_portifas/**

## Estrutura (é assim que tem de ficar no GitHub)

```
eria_portifas/                 ← raiz do repositório
├── index.html                 ← a página (TEM de estar na raiz)
├── README.md
├── LICENSE
└── assets/
    ├── css/style.css          ← cores, fontes e layout
    ├── js/
    │   ├── content.js         ← TODOS os textos, projetos, links e o Letterboxd (PT e EN)
    │   └── main.js            ← funcionamento (não precisa mexer)
    ├── fonts/                 ← Elms Sans, normal e itálica, pesos 100 a 900 (licença OFL, já inclusa)
    └── img/
        ├── favicon.svg        ← ícone da aba do navegador
        ├── og-cover.jpg       ← imagem que aparece ao compartilhar o link
        ├── projetos/          ← capas e imagens dos projetos (Private Day 2026 e 2027 e The Buena já estão aqui)
        ├── experimentos/      ← a imagem da carta
        ├── ui/                ← a estrela animada do selo "voltar ao topo"
        └── sobre/             ← sua foto da aba Sobre
```

## Como publicar no GitHub Pages (passo a passo)

**O que deu errado antes:** a pasta `assets` foi aberta e só o que estava *dentro* dela (`css`, `js`, `fonts`, `img`) foi arrastado. Assim essas pastas foram parar soltas na raiz. O certo é arrastar a pasta `assets` **inteira, fechada**, junto com o `index.html`.

> Agora o site procura os arquivos sozinho e funciona mesmo se isso acontecer de novo. Mas o jeito certo continua sendo o de baixo.

### 1. Limpe o repositório
Em github.com/eu-eria/eria_portifas, apague o que estiver lá (menos o `README.md` e o `LICENSE`, que serão substituídos):
- **Pastas** (`assets`, `css`, `js`, `fonts`, `img`): entre na pasta, clique nos **três pontinhos (…)** no canto superior direito → **Delete directory** → **Commit changes**.
- **Arquivos** (`index.html`): abra o arquivo → **três pontinhos (…)** → **Delete file** → **Commit changes**.

### 2. Prepare os arquivos no computador
Descompacte o `eria_portifas.zip` e **abra** a pasta `eria_portifas`. Dentro dela você deve ver exatamente:

```
assets/      ← pasta (NÃO abra)
index.html
LICENSE
README.md
```

### 3. Envie
1. No repositório, clique em **Add file → Upload files**.
2. Na pasta `eria_portifas` do seu computador, selecione **esses 4 itens** (Cmd+A no Mac / Ctrl+A no Windows) e **arraste** para a área pontilhada do GitHub.
   - Arraste a pasta `assets` **fechada**. Não entre nela.
   - Não arraste a pasta `eria_portifas` em si, só o que está dentro.
   - Use Chrome, Edge ou Firefox. O botão "choose your files" não envia pastas; arrastar envia.
3. Espere a lista carregar. Ela deve mostrar caminhos como `assets/css/style.css`, `assets/js/main.js`, `assets/fonts/...`. Se aparecer `css/style.css` sem o `assets/` na frente, a pasta foi aberta: cancele e repita.
4. Clique em **Commit changes**.

### 4. Confira
- A raiz do repositório deve mostrar só: `assets`, `index.html`, `LICENSE`, `README.md`.
- Em **Settings → Pages**: **Deploy from a branch**, branch `main`, pasta `/ (root)`.
- Na aba **Actions**, espere o "pages build and deployment" ficar verde (1 a 3 minutos).
- Abra https://eu-eria.github.io/eria_portifas/ e recarregue sem cache: **Cmd+Shift+R** (Mac) ou **Ctrl+Shift+R** (Windows).
- Se aparecer a mensagem "O site não encontrou seus arquivos", ela diz qual arquivo faltou.

### Em atualizações futuras
Para trocar só um arquivo (por exemplo `content.js`), entre na pasta dele no GitHub (`assets/js`), clique em **Add file → Upload files** *de dentro dessa pasta* e arraste o arquivo. Depois, no `index.html`, mude o número de `VERSAO` para o navegador de todo mundo baixar a versão nova.

## Como editar (tudo em `assets/js/content.js`)

- **Textos:** cada texto existe em português (`pt`) e inglês (`en`).
- **Marcadores ✎:** trechos entre `{{✎ ... }}` são lembretes do que falta preencher. Aparecem em azul no site enquanto `SHOW_EDIT_HINTS: true`. Antes da versão final, mude para `false`.
- **E-mail e redes:** `email` e `socials` no topo do arquivo.
- **Sua foto:** coloque em `assets/img/sobre/` e escreva o caminho em `aboutPhoto`.
- **Letterboxd:** escreva seu usuário em `letterboxd.user`. O ingresso da aba Sobre passa a mostrar sozinho a sua última review. A busca usa serviços gratuitos que leem o RSS do Letterboxd; se eles falharem, aparece o filme que estiver em `letterboxd.fallback`.
- **Projetos:** cada projeto tem `image` (capa) e `gallery` (a primeira imagem da galeria aparece como detalhe ao lado da capa). Campo vazio = arte provisória. Os que têm `featured: true` aparecem no Início.
- **Formas no texto de apresentação:** em `intro.text` dá para usar `[[bola]]`, `[[quadrado]]`, `[[rabisco]]` e `[[estrela]]`.
- **Destaques:** `<em>palavra</em>` deixa a palavra azul, fina e em itálico (Elms Sans Light Italic).
- **Cores:** variáveis no topo de `assets/css/style.css`.
- **Nomes de arquivo:** o GitHub Pages diferencia maiúsculas de minúsculas. Use sempre minúsculas, sem espaços nem acentos.

## Detalhes de interação

- **Cursor:** seta de ferramenta de design (clara; azul sobre o que é clicável) com uma etiqueta que diz a ação. As setas ficam na seção 2 do `style.css`.
- **Navegação:** o nome fica no alto à esquerda e os três tópicos (Trabalhos, Experimentos, Sobre) ficam fixos no canto inferior direito. O PT/EN está no rodapé.
- **Capa em vídeo:** um projeto pode ter `video` (mp4 curto, sem som) além de `image`; a imagem aparece enquanto o vídeo carrega. Veja o projeto The Buena.
- **Espaço reservado:** um projeto com `placeholder: true` aparece como "Em breve" na aba Trabalhos e não abre página. Troque pelo projeto de verdade quando tiver.
- **Rodapé:** em Experimentos e Sobre ele fica compacto, sem a chamada de contato (classe `ft-compact`). Dentro de um projeto, o "Vamos conversar" aparece bem pequeno (classe `ft-case`). O selo "voltar ao topo" tem a estrela animada no centro (`assets/img/ui/estrela.mp4`).
- **Chamada para Experimentos (Início):** título grande e uma prévia viva de cada experimento. Textos em `home.labKicker`, `home.labTitle` e `home.labText`.
- **Respiro entre as dobras:** a variável `--fold` no topo do `style.css` controla o espaço entre as seções.

## Como ver no seu computador

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Licença

Uso pessoal. Todo o conteúdo visual e textual pertence a Éria Alencar. A fonte Elms Sans é distribuída sob a SIL Open Font License (arquivo em `assets/fonts/`).
