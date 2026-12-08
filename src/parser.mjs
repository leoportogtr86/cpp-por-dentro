// Pin both official packages: the runtime and the C++ grammar.
const RUNTIME = 'https://cdn.jsdelivr.net/npm/web-tree-sitter@0.25.10/';
const GRAMMAR = 'https://cdn.jsdelivr.net/npm/tree-sitter-cpp@0.23.4/tree-sitter-cpp.wasm';

export async function loadParser() {
  const { Parser, Language } = await import(RUNTIME + 'tree-sitter.js');
  await Parser.init({ locateFile: (file) => RUNTIME + file });
  const language = await Language.load(GRAMMAR);
  const parser = new Parser();
  parser.setLanguage(language);
  return parser;
}

export const childrenOf = (node) => node.children.filter((child) => child.isNamed || child.isMissing || child.isError);

export function nodeAt(root, index) {
  let node = root;
  while (node) {
    const child = childrenOf(node).find((candidate) =>
      candidate.startIndex <= index && index < candidate.endIndex,
    );
    if (!child) return node;
    node = child;
  }
  return root;
}

export function location(node) {
  const start = node.startPosition;
  const end = node.endPosition;
  return start.row === end.row
    ? `Linha ${start.row + 1} · Coluna ${start.column + 1}`
    : `Linhas ${start.row + 1}–${end.row + 1}`;
}
