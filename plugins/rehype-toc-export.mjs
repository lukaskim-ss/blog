// 본문의 h2·h3를 모아 `export const toc = [...]`로 내보낸다(목차용).
// rehype-slug 다음에 실행해야 id가 붙어 있다.
import { toString } from 'hast-util-to-string';
import { valueToEstree } from 'estree-util-value-to-estree';
import { visit } from 'unist-util-visit';

export default function rehypeTocExport() {
  return (tree) => {
    const toc = [];
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'h2' && node.tagName !== 'h3') return;
      const id = node.properties?.id;
      const text = toString(node).trim();
      if (typeof id === 'string' && text) {
        toc.push({ id, text, depth: node.tagName === 'h2' ? 2 : 3 });
      }
    });

    tree.children.push({
      type: 'mdxjsEsm',
      value: '',
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [
            {
              type: 'ExportNamedDeclaration',
              specifiers: [],
              source: null,
              declaration: {
                type: 'VariableDeclaration',
                kind: 'const',
                declarations: [
                  {
                    type: 'VariableDeclarator',
                    id: { type: 'Identifier', name: 'toc' },
                    init: valueToEstree(toc),
                  },
                ],
              },
            },
          ],
        },
      },
    });
  };
}
