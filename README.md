# eria_portifas

Portfólio de Éria Alencar, designer multidisciplinar e artista visual. Site de uma página só com abas (Início, Trabalhos, Experimentos, Sobre, Contato), feito em HTML, CSS e JavaScript puro. Não precisa de build nem de instalar nada.

Endereço publicado: **https://eu-eria.github.io/eria_portifas/**

## Estrutura (é assim que tem de ficar no GitHub)

```
eria_portifas/                 ← raiz do repositório
├── index.html                 ← a página (TEM de estar na raiz)
├── .nojekyll                  ← diz ao GitHub Pages para servir os arquivos como estão
├── .gitignore
├── README.md
├── LICENSE
└── assets/
    ├── css/style.css          ← cores, fontes e layout
    ├── js/
    │   ├── content.js         ← TODOS os textos, projetos, links e o Letterboxd (PT e EN)
    │   └── main.js            ← funcionamento (não precisa mexer)
    ├── fonts/                 ← Bricolage Grotesque e Geist (licença OFL, já inclusas)
    └── img/
        ├── favicon.svg        ← ícone da aba do navegador
        ├── og-cover.jpg       ← imagem que aparece ao compartilhar o link
        ├── projetos/          ← capas e imagens dos projetos
        └── sobre/             ← sua foto da aba Sobre
```

## Como publicar no GitHub Pages

1. No repositório, apague os arquivos antigos (dá para apagar a pasta `assets` inteira: abra-a, clique nos três pontinhos → **Delete directory**).
2. Clique em **Add file → Upload files** e arraste **o conteúdo** da pasta descompactada (o `index.html`, a pasta `assets` etc.), e não a pasta em si.
3. Clique em **Commit changes**.
4. Em **Settings → Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`. Salve.
5. Espere de 1 a 3 minutos e abra https://eu-eria.github.io/eria_portifas/

## Como editar (tudo em `assets/js/content.js`)

- **Textos:** cada texto existe em português (`pt`) e inglês (`en`).
- **Marcadores ✎:** trechos entre `{{✎ ... }}` são lembretes do que falta preencher. Aparecem em azul no site enquanto `SHOW_EDIT_HINTS: true`. Antes da versão final, mude para `false`.
- **E-mail e redes:** `email` e `socials` no topo do arquivo.
- **Sua foto:** coloque em `assets/img/sobre/` e escreva o caminho em `aboutPhoto`.
- **Letterboxd:** escreva seu usuário em `letterboxd.user`. O ingresso da aba Sobre passa a mostrar sozinho a sua última review. A busca usa serviços gratuitos que leem o RSS do Letterboxd; se eles falharem, aparece o filme que estiver em `letterboxd.fallback`.
- **Projetos:** cada projeto tem `image` (capa) e `gallery` (a primeira imagem da galeria aparece como detalhe ao lado da capa). Campo vazio = arte provisória. Os que têm `featured: true` aparecem no Início.
- **Formas no texto de apresentação:** em `intro.text` dá para usar `[[bola]]`, `[[quadrado]]`, `[[rabisco]]` e `[[estrela]]`.
- **Destaques:** `<em>palavra</em>` deixa a palavra fina, condensada e azul.
- **Cores:** variáveis no topo de `assets/css/style.css`.
- **Nomes de arquivo:** o GitHub Pages diferencia maiúsculas de minúsculas. Use sempre minúsculas, sem espaços nem acentos.

## Como ver no seu computador

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Licença

Uso pessoal. Todo o conteúdo visual e textual pertence a Éria Alencar. As fontes Bricolage Grotesque e Geist são distribuídas sob a SIL Open Font License (arquivos em `assets/fonts/`).
