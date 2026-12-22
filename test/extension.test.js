'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'besender-aggregate.user.js'), 'utf8');
const manifestText = fs.readFileSync(path.join(root, 'extension', 'manifest.json'), 'utf8');
const manifest = JSON.parse(manifestText);
const zipped = name => execFileSync('unzip', ['-p', path.join(root, 'besender-tools-chrome.zip'), name], { encoding: 'utf8' });

test('the extension runs on exactly the same pages as the userscript', () => {
  const matches = Array.from(script.matchAll(/^\/\/ @match\s+(\S+)$/gm), m => m[1]);
  assert.deepEqual(manifest.content_scripts[0].matches, matches);
});

test('the extension requests no extra permissions', () => {
  assert.equal(manifest.permissions, undefined);
  assert.equal(manifest.host_permissions, undefined);
});

test('the package contains the current code without the userscript header', () => {
  const content = zipped('content.js');
  assert.ok(content.length > 0 && script.endsWith(content));
  assert.doesNotMatch(content, /UserScript|@updateURL/);
  assert.equal(zipped('manifest.json'), manifestText);
  assert.equal(manifest.version, script.match(/^\/\/ @version\s+(\S+)$/m)[1]);
});

test('the manifest meets Chrome Web Store limits', () => {
  assert.ok(manifest.description.length <= 132);
  assert.equal(manifest.key, undefined);
});
