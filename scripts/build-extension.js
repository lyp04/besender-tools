'use strict';

// 把 besender-aggregate.user.js 和 extension/ 打成上传 Chrome 应用商店的安装包 besender-tools-chrome.zip。
// 扩展和 Tampermonkey 脚本共用同一份代码，打包时去掉脚本头部；版本号以头部的 @version 为准。

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');
const output = path.join(root, 'besender-tools-chrome.zip');
const script = fs.readFileSync(path.join(root, 'besender-aggregate.user.js'), 'utf8');
const version = script.match(/^\/\/ @version\s+(\S+)$/m)[1];

const manifestPath = path.join(root, 'extension', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
manifest.version = version;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

const code = script.slice(script.indexOf('// ==/UserScript==') + '// ==/UserScript=='.length).trimStart();

const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'besender-tools-'));
try {
  fs.cpSync(path.join(root, 'extension'), stage, { recursive: true });
  fs.writeFileSync(path.join(stage, 'content.js'), code);
  fs.rmSync(output, { force: true });
  execFileSync('zip', ['-X', '-q', '-r', output, 'manifest.json', 'content.js', 'icons'], { cwd: stage });
} finally {
  fs.rmSync(stage, { recursive: true, force: true });
}
console.log(`besender-tools-chrome.zip ${version}`);
