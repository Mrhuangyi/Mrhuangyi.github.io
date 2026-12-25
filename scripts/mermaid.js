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

var MERMAID_SNIPPET =
    MERMAID_STYLE +
    '<script src="https://unpkg.com/mermaid@10.9.1/dist/mermaid.min.js"></script>\n' +
    '<script>if (window.mermaid) { mermaid.initialize({ startOnLoad: true, securityLevel: "loose" }); }</script>\n';

hexo.extend.filter.register('after_render:html', function(str) {
    if (typeof str !== 'string') return str;
    if (str.indexOf('class="mermaid"') === -1) return str;
    if (str.indexOf('mermaid.min.js') !== -1) return str;
    var idx = str.lastIndexOf('</body>');
    if (idx === -1) return str;
    return str.slice(0, idx) + MERMAID_SNIPPET + str.slice(idx);
}, 9);