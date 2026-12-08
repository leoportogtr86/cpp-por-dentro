# C++ por Dentro

[**Abrir no GitHub Pages**](https://leoportogtr86.github.io/cpp-por-dentro/)

Visualizador didático da sintaxe C++. Edite um trecho, clique em uma parte do código e veja como ela se encaixa na árvore. Abra um ramo e escolha um nó para ver a explicação e a linha correspondente. Inclui exemplos de laço, funções, conversões de tipos e classes.

A análise ocorre no navegador. A página baixa do jsDelivr versões fixadas de [Web Tree-sitter](https://github.com/tree-sitter/tree-sitter/tree/master/lib/binding_web) e da [gramática C++](https://github.com/tree-sitter/tree-sitter-cpp), ambas MIT. O texto do editor não é enviado, armazenado nem executado pelo app. Não é um compilador, não resolve tipos ou cabeçalhos e pode não reconhecer toda construção recente da linguagem.

## Camadas

| Camada | Arquivos | Responsabilidade |
| --- | --- | --- |
| Análise | `src/parser.mjs` | Carregar o analisador, navegar na árvore e indicar a posição de um nó. Sem acesso ao DOM. |
| Conteúdo | `src/terms.mjs`, `src/examples.mjs` | Explicações e exemplos em português. |
| Interface | `src/editor-view.mjs`, `src/tree-view.mjs`, `index.html`, `style.css` | Exibir e editar código, navegar nos ramos e mostrar a interface. |
| Aplicação | `src/app.mjs` | Ligar os controles às camadas, coordenar a análise e atualizar o painel de detalhes. |

## Rodar localmente

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Não há servidor de aplicação, instalação npm ou etapa de build. É preciso internet para a primeira carga do analisador. O GitHub Pages publica a raiz da branch `main`.

## Testes

```bash
node --test
```
