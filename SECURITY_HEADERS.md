# Предлагаемая конфигурация безопасности

Документ подготовлен для production-хостинга. Заголовки не применяются локально.

```text
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self'; upgrade-insecure-requests
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

CSP сначала проверять через `Content-Security-Policy-Report-Only` на staging. В проекте есть inline-стили и inline SVG, поэтому окончательная политика требует браузерной проверки. GitHub Pages не даёт полноценного управления response headers. Для этих заголовков нужен хостинг с настройкой headers или reverse proxy. HSTS включать после подтверждения стабильного HTTPS.

В просмотренных исходниках не найдены API-ключи, токены, пароли и `.env`-файлы. Внешние скрипты, CDN, аналитика и рекламные пиксели не подключены. `.gitignore` исключает `dist/`, `scratchpad/`, `.DS_Store`, `node_modules/` и `*.fig`. Перед передачей репозитория нужно повторить сканирование всей истории Git.
