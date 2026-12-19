#!/usr/bin/env node
/* ============================================================
   build-snapshot.js —— 给 theme-editor.html 生成内嵌的主应用快照
   ------------------------------------------------------------
   为什么需要这一步：
     theme-editor.html 要「真实预览」，就得让主应用真的跑起来。
     但编辑器要能单独拷走（一个 HTML 双击就能用），旁边往往没有
     dist/ENcwork-otto.html；file:// 下 fetch 又被浏览器一律拦掉。
     所以把主应用压进编辑器里。

   为什么可以剥 vendor：
     主应用里 5 个纯第三方库只服务于「导出 PDF / 网页截图 / 拼音搜索」：
       pdf.js (1062KB) · pdf.js worker (312KB) · jsPDF (357KB)
       snapdom (242KB) · pinyin-pro (231KB)
     主题预览一条都用不到。实测剥掉后主应用的卡片渲染、圆角、
     字号、设置页、作业编辑器、主题层叠完全不变（cards=9、14px、
     16.32px、0 报错）。

   用法：
     node tools/theme-editor/build-snapshot.js
     node tools/theme-editor/build-snapshot.js --check   # 只校验是否过期

   退出码：0 成功 / 1 失败 / 2 需要更新（--check 且内容不一致）
   ============================================================ */
'use strict';

var fs = require('fs');
var path = require('path');
var zlib = require('zlib');

var ROOT = path.resolve(__dirname, '..', '..');
var APP = path.join(ROOT, 'dist', 'ENcwork-otto.html');
var EDITOR = path.join(ROOT, 'tools', 'theme-editor', 'theme-editor.html');
var MARK = '@@ENC_SNAPSHOT_B64@@';

/* 这些库的 script 块整块替换成空，判断依据是块开头 300 字符里的许可证标记 */
var VENDOR_SIG = /licstart|jsPDF - PDF Document|snapdom|pinyin-pro/i;

function stripVendor(html) {
  var re = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  var blocks = [];
  var m;
  while ((m = re.exec(html))) {
    blocks.push({ full: m[0], body: m[2] });
  }
  var removed = 0;
  var out = html;
  blocks.forEach(function (b) {
    if (!VENDOR_SIG.test(b.body.slice(0, 300))) return;
    out = out.split(b.full).join('<scr' + 'ipt></scr' + 'ipt>');
    removed++;
  });
  return { html: out, removed: removed, total: blocks.length };
}

function main() {
  var checkOnly = process.argv.indexOf('--check') >= 0;

  if (!fs.existsSync(APP)) {
    console.error('找不到主应用：' + APP);
    process.exit(1);
  }
  if (!fs.existsSync(EDITOR)) {
    console.error('找不到编辑器：' + EDITOR);
    process.exit(1);
  }

  var app = fs.readFileSync(APP, 'utf8');
  var stripped = stripVendor(app);

  var gz = zlib.gzipSync(Buffer.from(stripped.html, 'utf8'), { level: 9 });
  var b64 = gz.toString('base64');

  var editor = fs.readFileSync(EDITOR, 'utf8');
  var reMark = new RegExp('var EMBED_SNAPSHOT_B64 = \'' + MARK.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\';');
  if (!reMark.test(editor)) {
    // 已经生成过：把旧的 base64 换掉
    var reOld = /var EMBED_SNAPSHOT_B64 = '[A-Za-z0-9+/=]*';/;
    if (!reOld.test(editor)) {
      console.error('编辑器里找不到 EMBED_SNAPSHOT_B64 占位符，先确认文件结构。');
      process.exit(1);
    }
    var next = editor.replace(reOld, function () {
      return 'var EMBED_SNAPSHOT_B64 = \'' + b64 + '\';';
    });
    var same = next === editor && editor.indexOf(b64) >= 0;
    if (checkOnly) {
      console.log(same ? '快照是最新的。' : '快照已过期，需要重新生成。');
      process.exit(same ? 0 : 2);
    }
    if (same) {
      console.log('快照已是最新，无需改写。');
    } else {
      fs.writeFileSync(EDITOR, next);
      console.log('已写入编辑器。');
    }
  } else {
    var next2 = editor.replace(reMark, function () {
      return 'var EMBED_SNAPSHOT_B64 = \'' + b64 + '\';';
    });
    if (checkOnly) {
      console.log('快照占位符还在，需要生成。');
      process.exit(2);
    }
    fs.writeFileSync(EDITOR, next2);
    console.log('已写入编辑器（首次生成）。');
  }

  console.log('主应用     : ' + (app.length / 1024 / 1024).toFixed(2) + 'MB');
  console.log('剥离 vendor: ' + stripped.removed + '/' + stripped.total + ' 块 → '
    + (stripped.html.length / 1024 / 1024).toFixed(2) + 'MB');
  console.log('gzip       : ' + (gz.length / 1024).toFixed(0) + 'KB');
  console.log('base64     : ' + (b64.length / 1024).toFixed(0) + 'KB');
  var sz = fs.statSync(EDITOR).size;
  console.log('编辑器总大小: ' + (sz / 1024 / 1024).toFixed(2) + 'MB');
}

main();
