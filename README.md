# eria_portifas

Portfólio pessoal de Éria Alencar: um site de uma página só, com abas (Início, Trabalhos, Laboratório, Sobre, Contato), feito em HTML, CSS e JavaScript puro. Não precisa de build nem de instalar nada.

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
    ├── css/
    │   └── style.css          ← cores, fontes e layout
    ├── js/
    │   ├── content.js         ← TODOS os textos, projetos e links (PT e EN)
    │   └── main.js            ← funcionamento (não precisa mexer)
    └── img/
        ├── favicon.svg        ← ícone da aba do navegador
        ├── og-cover.jpg       ← imagem que aparece ao compartilhar o link
        ├── projetos/          ← capas e imagens dos cases
        └── sobre/             ← fotos das polaroids da aba Sobre
```

## Como publicar no GitHub Pages

1. No repositório, apague os arquivos antigos (sobretudo a pasta `assets/js/assets/`, que estava no lugar errado).
2. Clique em **Add file → Upload files** e arraste **o conteúdo** da pasta descompactada (o `index.html`, a pasta `assets` etc.), e não a pasta em si.
   - O arquivo `.nojekyll` começa com ponto e pode ficar oculto no seu computador. No Mac, aperte `Cmd + Shift + .` no Finder para vê-lo. Se ele não for, o site funciona igual.
3. Clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em **Source**, escolha **Deploy from a branch**, depois a branch `main` e a pasta `/ (root)`. Salve.
5. Espere 1 a 3 minutos e abra https://eu-eria.github.io/eria_portifas/

## Como editar

- **Textos, projetos, e-mail e redes:** tudo fica em `assets/js/content.js`, em português (`pt`) e inglês (`en`).
- **Marcadores ✎:** trechos entre `{{✎ ... }}` são lembretes do que falta preencher. Eles aparecem destacados em azul no site enquanto `SHOW_EDIT_HINTS: true`. Antes da versão final, mude para `false`.
- **Imagens:** coloque em `assets/img/projetos/` ou `assets/img/sobre/` e escreva o caminho no campo `image`, `gallery` ou `aboutPhotos` (ex.: `'assets/img/projetos/nexo-capa.jpg'`). Campo vazio = arte provisória.
- **Cores e fontes:** variáveis no topo de `assets/css/style.css`.
- **Nomes de arquivo:** o GitHub Pages diferencia maiúsculas de minúsculas. `Capa.JPG` e `capa.jpg` são arquivos diferentes. Use sempre minúsculas, sem espaços nem acentos.

## Como ver no seu computador

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Licença

Uso pessoal. Todo o conteúdo visual e textual pertence a Éria Alencar.
