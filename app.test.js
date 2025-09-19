import { test } from 'node:test';
import assert from 'node:assert';
import { hello } from './app.js';

test('hello function returns correct greeting', () => {
  assert.strictEqual(hello("Kent"), "Hello, Kent!");
});