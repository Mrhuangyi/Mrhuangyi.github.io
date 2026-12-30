/* global hexo */
'use strict';

/**
 * Mermaid 图表支持
 *
 * 1. before_post_render（优先级 9，先于 Hexo 内置的 backtick_code_block 优先级 10）：
 *    把 ```mermaid 代码块转换成 <pre class="mermaid">，避免被 highlight.js 当作普通代码高亮，
 *    同时保证 mermaid 源码里的 --> 等字符能被正确当作纯文本读取。
 * 2. after_render:html（仅当页面包含 mermaid 图时）：
 *    在 </body> 前注入 mermaid.js 并初始化，避免全站每个页面都加载这份较大的脚本。
 */

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

// 匹配行首的 ```mermaid ... ``` 代码块
var rMermaidFence = /(^|\n)[ \t]*```[ \t]*mermaid[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*```[ \t]*(?=\r?\n|$)/g;

hexo.extend.filter.register('before_post_render', function(data) {
    if (typeof data.content !== 'string') return data;
    data.content = data.content.replace(rMermaidFence, function(match, lead, code) {
        return lead + '<pre class="mermaid">' + escapeHtml(code) + '</pre>';
    });
    return data;
}, 9);

// 让 mermaid 渲染出的图居中展示
var MERMAID_STYLE =
    '<style>' +
    'pre.mermaid{text-align:center;overflow-x:auto;}' +
    'pre.mermaid svg{display:block;margin-left:auto;margin-right:auto;max-width:100%;height:auto;}' +
    '</style>\n';

// 自托管 mermaid（source/lib/mermaid/mermaid.min.js），避免依赖不可控的外部 CDN；
// 并且不等待 window.load（页面里有其它第三方异步脚本可能长期挂起），
// 而是在脚本执行时就完成初始化，并用 IntersectionObserver 做按需渲染，
// 避免一篇长文里的几十张图一次性同步渲染把主线程卡住。
var MERMAID_INIT_SCRIPT =
    '(function () {\n' +
    '  if (!window.mermaid) { return; }\n' +
    '  mermaid.initialize({ startOnLoad: false, securityLevel: "loose" });\n' +
    '  var nodes = Array.prototype.slice.call(document.querySelectorAll("pre.mermaid"));\n' +
    '  if (!nodes.length) { return; }\n' +
    '  var queue = Promise.resolve();\n' +
    '  var run = function (node) {\n' +
    '    queue = queue.then(function () { return mermaid.run({ nodes: [node] }); }).catch(function () {});\n' +
    '  };\n' +
    '  if (!("IntersectionObserver" in window)) {\n' +
    '    nodes.forEach(run);\n' +
    '    return;\n' +
    '  }\n' +
    '  var observer = new IntersectionObserver(function (entries) {\n' +
    '    entries.forEach(function (entry) {\n' +
    '      if (entry.isIntersecting) {\n' +
    '        observer.unobserve(entry.target);\n' +
    '        run(entry.target);\n' +
    '      }\n' +
    '    });\n' +
    '  }, { rootMargin: "300px 0px" });\n' +
    '  nodes.forEach(function (node) { observer.observe(node); });\n' +
    '})();\n';

var MERMAID_SNIPPET =
    MERMAID_STYLE +
    '<script src="/lib/mermaid/mermaid.min.js"></script>\n' +
    '<script>' + MERMAID_INIT_SCRIPT + '</script>\n';

hexo.extend.filter.register('after_render:html', function(str) {
    if (typeof str !== 'string') return str;
    if (str.indexOf('class="mermaid"') === -1) return str;
    if (str.indexOf('mermaid.min.js') !== -1) return str;
    var idx = str.lastIndexOf('</body>');
    if (idx === -1) return str;
    return str.slice(0, idx) + MERMAID_SNIPPET + str.slice(idx);
}, 9);