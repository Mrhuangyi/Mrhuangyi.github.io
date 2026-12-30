{% if theme.valine.enable and theme.valine.appid and theme.valine.appkey %}
  {# 改为异步加载 + 本地自托管资源：cdn1.lncld.net 域名已失效、cdn.jsdelivr.net 经常不可达，
     同步加载会让浏览器一直卡在脚本请求上，整页无法渲染、后续脚本（如 mermaid）也不会执行 #}
  <script type="text/javascript">
    (function () {
      var GUEST = ['nick', 'mail', 'link'];
      var guest = '{{ theme.valine.guest_info }}'.split(',').filter(function (item) {
        return GUEST.indexOf(item) > -1;
      });

      function initValine() {
        if (!window.Valine) {
          return;
        }
        try {
          new Valine({
            el: '#comments',
            verify: {{ theme.valine.verify }},
            notify: {{ theme.valine.notify }},
            appId: '{{ theme.valine.appid }}',
            appKey: '{{ theme.valine.appkey }}',
            placeholder: '{{ theme.valine.placeholder }}',
            avatar: '{{ theme.valine.avatar }}',
            guest_info: guest,
            pageSize: '{{ theme.valine.pageSize }}' || 10
          });
        } catch (e) {
          // 评论组件初始化失败不影响页面其它功能
        }
      }

      function loadScript(src, onload) {
        var script = document.createElement('script');
        script.async = true;
        script.src = src;
        script.onload = onload;
        script.onerror = function () {
          // 资源加载失败时静默放弃评论模块，不阻塞页面
        };
        document.head.appendChild(script);
      }

      // Valine 依赖 LeanCloud 的 AV 全局对象，必须先加载 av-min.js
      loadScript('/lib/valine/av-min.js', function () {
        loadScript('/lib/valine/Valine.min.js', initValine);
      });
    })();
  </script>
{% endif %}
