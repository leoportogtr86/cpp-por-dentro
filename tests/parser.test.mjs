import test from 'node:test';
import assert from 'node:assert/strict';
import { childrenOf, location, nodeAt } from '../src/parser.mjs';
import { describe } from '../src/terms.mjs';
import { examples } from '../src/examples.mjs';

const point = (column) => ({ row: 0, column });
const node = (type, start, end, children = []) => ({
  type, startIndex: start, endIndex: end, children, isNamed: true,
  startPosition: point(start), endPosition: point(end),
});

test('encontra o menor nó nomeado e respeita o fim exclusivo', () => {
  const name = node('identifier', 4, 8);
  const decl = node('declaration', 0, 11, [name]);
  const root = node('translation_unit', 0, 11, [decl]);
  assert.equal(nodeAt(root, 5), name);
  assert.equal(nodeAt(root, 8), decl);
  assert.equal(nodeAt(root, 11), root);
});

test('esconde pontuação, mas preserva elementos esperados e erros', () => {
  const punct = { isNamed: false };
  const missing = { isMissing: true };
  const error = { isError: true };
  assert.deepEqual(childrenOf({ children: [punct, missing, error] }), [missing, error]);
  assert.equal(describe(missing)[0], 'Elemento esperado');
});

test('usa linhas e colunas começando em 1 nas explicações', () => {
  assert.equal(location(node('identifier', 4, 8)), 'Linha 1 · Coluna 5');
  assert.equal(describe({ type: 'for_statement' })[0], 'Laço for');
  assert.deepEqual(examples.map((item) => item.id), ['loop', 'function', 'types', 'class']);
});
