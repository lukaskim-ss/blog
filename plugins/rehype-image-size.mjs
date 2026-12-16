// 본문 이미지(/로 시작하는 public 경로)의 실제 크기를 읽어 width·height를 넣는다.
// 크기를 알아야 next/image가 자리를 미리 잡아 화면이 밀리지 않는다.
import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';
import { visit } from 'unist-util-visit';

export default function rehypeImageSize() {
  const publicDir = path.join(process.cwd(), 'public');
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img') return;
      const src = node.properties?.src;
      if (typeof src !== 'string' || !src.startsWith('/')) return;
      if (node.properties.width && node.properties.height) return;
      const file = path.join(publicDir, decodeURIComponent(src.split('?')[0]));
      if (!file.startsWith(publicDir) || !fs.existsSync(file)) {
        throw new Error(`본문 이미지 파일이 없습니다: public${src}`);
      }
      const { width, height } = imageSize(fs.readFileSync(file));
      node.properties.width = width;
      node.properties.height = height;
    });
  };
}
