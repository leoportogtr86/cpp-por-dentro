// The textarea remains native for editing, keyboards and assistive technology.
const TOKEN = /(\/\/.*|^\s*#.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:int|double|float|char|void|bool|return|for|while|if|else|class|struct|public|private|auto|const|static_cast|true|false)\b|\b\d+(?:\.\d+)?\b)/g;

export function createEditorView({ input, highlight, gutter }) {
  let activeLine = -1;
  const document = input.ownerDocument;

  function syncScroll() {
    highlight.scrollTop = input.scrollTop;
    highlight.scrollLeft = input.scrollLeft;
    gutter.style.transform = 'translateY(' + -input.scrollTop + 'px)';
  }

  function tokenClass(token) {
    if (token.startsWith('//')) return 'token-comment';
    if (/^["'\d]/.test(token)) return 'token-literal';
    return 'token-key';
  }

  function paint() {
    const lines = input.value.split('\n');
    const content = document.createDocumentFragment();
    lines.forEach((line, index) => {
      const row = document.createElement('span');
      row.className = 'code-line';
      if (index === activeLine) row.classList.add('current');
      let cursor = 0;
      for (const match of line.matchAll(TOKEN)) {
        row.append(line.slice(cursor, match.index));
        const token = document.createElement('span');
        token.textContent = match[0];
        token.className = tokenClass(match[0]);
        row.append(token);
        cursor = match.index + match[0].length;
      }
      row.append(line.slice(cursor) || (line.length ? '' : '\u00a0'));
      content.append(row);
    });
    highlight.replaceChildren(content);
    gutter.textContent = lines.map((_, index) => index + 1).join('\n');
    syncScroll();
  }

  function showLine(index, reveal = false) {
    if (activeLine !== index) {
      highlight.children[activeLine]?.classList.remove('current');
      highlight.children[index]?.classList.add('current');
      activeLine = index;
    }
    if (!reveal || index < 0) return;
    const row = highlight.children[index];
    if (!row) return;
    const top = row.offsetTop;
    if (top < input.scrollTop || top + row.offsetHeight > input.scrollTop + input.clientHeight) {
      input.scrollTop = Math.max(0, top - 32);
      syncScroll();
    }
  }

  input.addEventListener('scroll', syncScroll);
  return { paint, showLine };
}
