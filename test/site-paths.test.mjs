import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sitePath } from '../src/lib/site-paths.ts';

test('uses the root URL for local development and the configured prefix for Pages', () => {
  assert.equal(sitePath('/cards/determinant/'), '/cards/determinant/');
  assert.equal(sitePath('/', '/math4ai'), '/math4ai/');
  assert.equal(sitePath('/#chapter-3.4', '/math4ai'), '/math4ai/#chapter-3.4');
  assert.equal(sitePath('/cards/determinant/', '/math4ai/'), '/math4ai/cards/determinant/');
});
