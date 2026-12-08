import { childrenOf } from './parser.mjs';
import { describe } from './terms.mjs';

const MAX_NODES = 1100;
const MAX_DEPTH = 42;

export function createTreeView(container, onSelect) {
  const document = container.ownerDocument;
  let rows = new Map();
  let selectedId;

  function message(text) {
    rows.clear();
    selectedId = undefined;
    const p = document.createElement('p');
    p.className = 'tree-empty';
    p.textContent = text;
    container.replaceChildren(p);
  }

  function render(root) {
    rows = new Map();
    selectedId = undefined;
    let truncated = false;

    function build(node, depth, branch) {
      if (rows.size >= MAX_NODES || depth > MAX_DEPTH) {
        truncated = true;
        return null;
      }
      const item = document.createElement('li');
      const row = document.createElement('div');
      row.className = 'tree-row';
      const button = document.createElement('button');
      const label = describe(node)[0];
      button.type = 'button';
      button.className = 'node-select';
      button.textContent = label;
      button.addEventListener('click', () => onSelect(node));
      const record = { row, button, branch };
      rows.set(node.id, record);
      const children = childrenOf(node);
      if (children.length && depth < MAX_DEPTH && rows.size < MAX_NODES) {
        const list = document.createElement('ul');
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'toggle';

        function setExpanded(open) {
          toggle.textContent = open ? '▾' : '▸';
          toggle.setAttribute('aria-expanded', String(open));
          toggle.setAttribute('aria-label', (open ? 'Fechar ' : 'Abrir ') + label);
          list.hidden = !open;
        }

        for (const child of children) {
          const element = build(child, depth + 1, [...branch, setExpanded]);
          if (element) list.append(element);
          else break;
        }
        row.append(toggle, button);
        item.append(row, list);
        toggle.addEventListener('click', () => setExpanded(list.hidden));
        setExpanded(depth < 3);
      } else {
        if (children.length) truncated = true;
        const bullet = document.createElement('span');
        bullet.className = 'leaf';
        bullet.textContent = '·';
        bullet.setAttribute('aria-hidden', 'true');
        row.append(bullet, button);
        item.append(row);
      }
      return item;
    }

    const list = document.createElement('ul');
    list.append(build(root, 0, []));
    container.replaceChildren(list);
    return { truncated };
  }

  function select(node, reveal = false) {
    const before = rows.get(selectedId);
    before?.row.classList.remove('active');
    before?.button.removeAttribute('aria-current');
    selectedId = node.id;
    const next = rows.get(selectedId);
    if (!next) return;
    next.row.classList.add('active');
    next.button.setAttribute('aria-current', 'true');
    if (!reveal) return;
    next.branch.forEach((expand) => expand(true));
    const bounds = container.getBoundingClientRect();
    const row = next.row.getBoundingClientRect();
    if (row.top < bounds.top || row.bottom > bounds.bottom) {
      container.scrollTop += row.top - bounds.top - 12;
    }
  }

  return { render, message, select };
}
