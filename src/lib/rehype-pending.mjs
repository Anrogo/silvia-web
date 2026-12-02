// Wraps "[PENDIENTE ...]" fragments in Markdown with <span class="pending"> so missing data stands out
const PATTERN = /(\[PENDIENTE[^\]]*\])/g;

function transform(node) {
  if (!node.children) return;
  node.children = node.children.flatMap((child) => {
    if (child.type !== 'text' || !child.value.includes('[PENDIENTE')) {
      transform(child);
      return [child];
    }
    return child.value
      .split(PATTERN)
      .filter(Boolean)
      .map((part) =>
        part.startsWith('[PENDIENTE')
          ? { type: 'element', tagName: 'span', properties: { className: ['pending'] }, children: [{ type: 'text', value: part }] }
          : { type: 'text', value: part },
      );
  });
}

export default function rehypePending() {
  return (tree) => transform(tree);
}
