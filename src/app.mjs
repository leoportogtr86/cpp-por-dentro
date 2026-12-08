import { createEditorView } from './editor-view.mjs';
import { examples } from './examples.mjs';
import { childrenOf, loadParser, location, nodeAt } from './parser.mjs';
import { describe } from './terms.mjs';
import { createTreeView } from './tree-view.mjs';

const byId = (id) => document.getElementById(id);
const input = byId('source-code');
const example = byId('example');
const status = byId('status');
const retry = byId('retry');
const editor = createEditorView({ input, highlight: byId('highlight'), gutter: byId('lines') });
const treeView = createTreeView(byId('tree'), (node) => inspect(node, 'tree'));
let parser;
let tree;
let parsedText = '';
let parseTimer;

function report(message, warning = false) {
  status.textContent = message;
  status.classList.toggle('status-warn', warning);
}

function inspect(node, origin) {
  byId('node-detail').hidden = !node;
  if (!node) {
    byId('node-title').textContent = 'Escolha um trecho';
    byId('node-help').textContent = 'Clique no código ou em um item da árvore para ver o que ele faz.';
    editor.showLine(-1);
    return;
  }
  const [title, explanation] = describe(node);
  byId('node-title').textContent = title;
  byId('node-help').textContent = explanation;
  byId('node-position').textContent = location(node);
  byId('node-type').textContent = node.type;
  editor.showLine(node.startPosition.row, origin !== 'editor');
  treeView.select(node, origin !== 'tree');
  if (origin === 'tree') input.setSelectionRange(node.startIndex, node.endIndex);
}

function parse({ preferred = false } = {}) {
  clearTimeout(parseTimer);
  if (!parser) return;
  tree?.delete();
  tree = null;
  const text = input.value;
  if (!text.trim()) {
    treeView.message('A árvore aparece assim que você escreve ou cola um trecho.');
    report('Nenhum código para analisar.');
    inspect(null);
    return;
  }
  try {
    tree = parser.parse(text);
    if (!tree) throw new Error('Análise interrompida');
    parsedText = text;
    const root = tree.rootNode;
    const { truncated } = treeView.render(root);
    if (root.hasError) report('Há trechos que o analisador não reconheceu. Confira os nós marcados.', true);
    else if (truncated) report('Árvore resumida para trechos grandes. Para ver tudo, use um exemplo menor.');
    else report('Sintaxe reconhecida · não é uma compilação');

    const initial = preferred && examples[Number(example.value)]?.id === 'loop'
      ? childrenOf(root).flatMap(childrenOf).flatMap(childrenOf).find((node) => node.type === 'for_statement')
      : null;
    inspect(initial || nodeAt(root, input.selectionStart), preferred ? 'example' : 'editor');
  } catch (error) {
    console.error('Falha no analisador C++', error);
    treeView.message('Não consegui analisar esse trecho. Experimente um trecho menor.');
    report('Análise interrompida.', true);
    inspect(null);
  }
}

function loadExample() {
  const picked = examples[Number(example.value)] ?? examples[0];
  input.value = picked.code;
  input.setSelectionRange(0, 0);
  input.scrollTop = input.scrollLeft = 0;
  editor.paint();
  parse({ preferred: true });
}

async function start() {
  retry.hidden = true;
  report('Carregando o analisador…');
  treeView.message('Preparando o Tree-sitter.');
  try {
    parser = await loadParser();
    parse({ preferred: true });
  } catch (error) {
    console.error('Falha ao carregar o Tree-sitter', error);
    report('O analisador não carregou. Verifique a conexão.', true);
    treeView.message('Se o problema continuar, recarregue a página.');
    retry.hidden = false;
  }
}

for (const [index, item] of examples.entries()) example.add(new Option(item.label, index));
example.addEventListener('change', loadExample);
byId('reset').addEventListener('click', loadExample);
retry.addEventListener('click', start);
input.addEventListener('input', () => {
  editor.paint();
  clearTimeout(parseTimer);
  parseTimer = setTimeout(parse, 180);
});
function inspectCursor() {
  if (tree && parsedText === input.value) {
    inspect(nodeAt(tree.rootNode, input.selectionStart), 'editor');
  }
}
input.addEventListener('click', inspectCursor);
input.addEventListener('keyup', (event) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)) inspectCursor();
});

loadExample();
start();
