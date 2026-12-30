{# Giscus comments (GitHub Discussions) · https://giscus.app #}
{% if theme.giscus.enable and theme.giscus.repo and theme.giscus.repo_id and theme.giscus.category_id %}
  <script src="https://giscus.app/client.js"
          data-repo="{{ theme.giscus.repo }}"
          data-repo-id="{{ theme.giscus.repo_id }}"
          data-category="{{ theme.giscus.category }}"
          data-category-id="{{ theme.giscus.category_id }}"
          data-mapping="{{ theme.giscus.mapping }}"
          data-strict="0"
          data-reactions-enabled="{{ theme.giscus.reactions_enabled }}"
          data-emit-metadata="0"
          data-input-position="{{ theme.giscus.input_position }}"
          data-theme="{{ theme.giscus.theme }}"
          data-lang="{{ theme.giscus.lang }}"
          data-loading="lazy"
          crossorigin="anonymous"
          async>
  </script>
{% endif %}
