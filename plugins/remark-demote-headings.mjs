// 글 본문에 '# 제목'(h1)이 있으면 모든 제목을 한 단계씩 내린다.
// 페이지의 h1은 글 제목 하나만 두기 위해서다(기존 글은 본문 소제목에 h1을 썼다).
import { visit } from 'unist-util-visit';

export default function remarkDemoteHeadings() {
  return (tree) => {
    let hasH1 = false;
    visit(tree, 'heading', (node) => {
      if (node.depth === 1) hasH1 = true;
    });
    if (!hasH1) return;
    visit(tree, 'heading', (node) => {
      node.depth = Math.min(node.depth + 1, 6);
    });
  };
}
