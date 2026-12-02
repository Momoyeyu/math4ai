import { sitePath } from './site-paths.ts';
import { defaultTreeAdapter as tree, html, parseFragment, serialize, type DefaultTreeAdapterTypes } from 'parse5';

interface Card {
  id: string;
  data: { title: string; aliases: string[] };
}

const skippedTags = new Set([
  'a', 'button', 'code', 'kbd', 'math', 'pre', 'samp', 'script', 'style', 'svg', 'template',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
]);

export function cardHref(id: string) {
  return sitePath('/cards/' + encodeURIComponent(id) + '/');
}

export function linkKnowledgeTerms(source: string, cards: readonly Card[]) {
  const byAlias = new Map<string, Card>();
  for (const card of cards) {
    for (const alias of [card.data.title, ...card.data.aliases]) {
      const key = alias.toLowerCase();
      const existing = byAlias.get(key);
      if (existing && existing.id !== card.id) {
        throw new Error('知识卡片关键词重复：' + alias + '（' + existing.id + '、' + card.id + '）');
      }
      byAlias.set(key, card);
    }
  }
  if (!byAlias.size) return { markup: source, matchedIds: new Set<string>() };

  const alternatives = [...byAlias.keys()].sort((a, b) => b.length - a.length).map(alias => {
    const escaped = alias.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&');
    const prefix = /^[a-z0-9_]/i.test(alias) ? '(?<![a-z0-9_])' : '';
    const suffix = /[a-z0-9_]$/i.test(alias) ? '(?![a-z0-9_])' : '';
    return prefix + escaped + suffix;
  });
  const pattern = new RegExp(alternatives.join('|'), 'giu');
  const fragment = parseFragment(source);
  const matchedIds = new Set<string>();

  function annotate(parent: DefaultTreeAdapterTypes.ParentNode) {
    // Iterate a snapshot because a match replaces the original text node.
    for (const node of [...tree.getChildNodes(parent)]) {
      if (tree.isElementNode(node)) {
        const skip = skippedTags.has(node.tagName) || node.attrs.some(({ name, value }) =>
          (name === 'class' && /(?:^|\s)katex(?:-|\s|$)/.test(value)) ||
          name === 'hidden' || (name === 'aria-hidden' && value === 'true'));
        if (!skip) annotate(node);
      } else if (tree.isTextNode(node)) {
        const text = node.value;
        let offset = 0;
        for (const match of text.matchAll(pattern)) {
          const [term] = match;
          const card = byAlias.get(term.toLowerCase());
          if (!card || match.index === undefined) continue;
          if (match.index > offset) tree.insertTextBefore(parent, text.slice(offset, match.index), node);
          const link = tree.createElement('a', html.NS.HTML, [
            { name: 'class', value: 'knowledge-term' },
            { name: 'href', value: cardHref(card.id) },
            { name: 'data-knowledge-card', value: card.id },
            { name: 'aria-haspopup', value: 'dialog' },
          ]);
          tree.insertText(link, term);
          tree.insertBefore(parent, link, node);
          matchedIds.add(card.id);
          offset = match.index + term.length;
        }
        if (offset > 0) {
          if (offset < text.length) tree.insertTextBefore(parent, text.slice(offset), node);
          tree.detachNode(node);
        }
      }
    }
  }

  annotate(fragment);
  return { markup: matchedIds.size ? serialize(fragment) : source, matchedIds };
}
