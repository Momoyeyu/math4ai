import assert from 'node:assert/strict';
import { test } from 'node:test';
import { linkKnowledgeTerms } from '../src/lib/knowledge-links.ts';

const cards = [
  { id: 'determinant', data: { title: '行列式', aliases: ['代数余子式', '二阶行列式'] } },
  { id: 'adam', data: { title: 'Adam', aliases: ['Adam(W)'] } },
  { id: 'adamw', data: { title: 'AdamW', aliases: [] } },
];

test('matches ordinary prose, preferring whole and longer terms', () => {
  const { markup, matchedIds } = linkKnowledgeTerms('<p>用（二阶行列式）检验 ADAM、AdamW、Adam(W) 和 preAdam。</p>', cards);
  assert.match(markup, /（<a [^>]*href="\/cards\/determinant\/"[^>]*>二阶行列式<\/a>）/);
  assert.match(markup, /href="\/cards\/adam\/"[^>]*>ADAM<\/a>/);
  assert.match(markup, /href="\/cards\/adamw\/"[^>]*>AdamW<\/a>/);
  assert.match(markup, /href="\/cards\/adam\/"[^>]*>Adam\(W\)<\/a> 和 preAdam。/);
  assert.deepEqual([...matchedIds], ['determinant', 'adam', 'adamw']);
});

test('keeps formula, code, heading and existing link markup intact', () => {
  const existing = '<h2>行列式</h2><a href="/common/">行列式</a><code>Adam</code><math><mtext>行列式</mtext></math><span class="katex-display">AdamW</span>';
  const { markup, matchedIds } = linkKnowledgeTerms(existing + '<p><strong>行列式</strong></p>', cards);
  assert.ok(markup.startsWith(existing));
  assert.equal((markup.match(/data-knowledge-card/g) ?? []).length, 1);
  assert.deepEqual([...matchedIds], ['determinant']);
});

test('rejects keywords shared by two cards, regardless of case', () => {
  assert.throws(() => linkKnowledgeTerms('', [
    ...cards,
    { id: 'duplicate', data: { title: '重复词条', aliases: ['adam'] } },
  ]), /知识卡片关键词重复：adam/);
});
