import type { HastNode } from '@/types';

/**
 * Class names renamed from unprefixed (KaTeX 0.16 bundled by rehype-katex)
 * to `katex-`-prefixed (KaTeX 0.19 CSS imported in layout.tsx).
 */
const KATEX_RENAMED_CLASSES = new Set([
  'accent',
  'base',
  'fix',
  'hbox',
  'hdashline',
  'hline',
  'inner',
  'newline',
  'overlay',
  'overline',
  'root',
  'rule',
  'sizing',
  'smash',
  'sout',
  'stretchy',
  'strut',
  'tag',
  'thinbox',
  'underline',
  'vbox',
]);

function normalizeSubtree(node: HastNode): void {
  const rawClassName = node.properties?.className;
  if (Array.isArray(rawClassName)) {
    node.properties!.className = rawClassName.map(token =>
      typeof token === 'string' && KATEX_RENAMED_CLASSES.has(token) ? `katex-${token}` : token
    );
  } else if (typeof rawClassName === 'string') {
    node.properties!.className = rawClassName
      .split(/\s+/)
      .map(token => (KATEX_RENAMED_CLASSES.has(token) ? `katex-${token}` : token))
      .join(' ');
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      normalizeSubtree(child);
    }
  }
}

function hasKatexClass(node: HastNode): boolean {
  const rawClassName = node.properties?.className;
  if (Array.isArray(rawClassName)) {
    return rawClassName.includes('katex');
  }
  if (typeof rawClassName === 'string') {
    return rawClassName.split(/\s+/).includes('katex');
  }
  return false;
}

function walkTree(node: HastNode): void {
  if (node.type === 'element' && hasKatexClass(node)) {
    normalizeSubtree(node);
    return;
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      walkTree(child);
    }
  }
}

/**
 * Rehype plugin that aligns rehype-katex (KaTeX 0.16.x) class names with the
 * project's top-level KaTeX 0.19.x stylesheet so fractions, struts, and sizing
 * metrics render without numerator/denominator overlap.
 */
export function rehypeNormalizeKatex() {
  return (tree: HastNode) => {
    walkTree(tree);
  };
}
