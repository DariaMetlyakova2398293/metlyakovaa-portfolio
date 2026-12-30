# Подготовка GitHub Pages

Рекомендуемое имя нового репозитория

`metlyakovaa-portfolio`

Репозиторий должен принадлежать согласованному владельцу или организации Дарьи. Он создаётся без подключения домена и без изменения DNS.

## Структура

- `.github/workflows/pages.yml` — workflow сборки и публикации только каталога `dist`
- `index.html`, `src/`, `media/`, `preloader-digits/` — исходники сайта и необходимые ресурсы
- `scripts/build.js` — чистая production-сборка
- `robots.txt` и `sitemap.xml` — текущие preview-версии
- `dist/` — локальный результат сборки, не источник ручных изменений

В workflow используются Node.js 20 и официальные GitHub Actions для Pages. В deployment artifact попадает только `dist`. Каталоги `review/`, `references/`, `path`, `scratchpad/`, локальный `.fig` и внутренние отчёты в workflow не передаются.

## Что сделать после создания репозитория

1. Создать публичный репозиторий `metlyakovaa-portfolio` без автогенерируемого README и без License.
2. Добавить remote и отправить текущую ветку `prelaunch-prep` для проверки. В `main` переносить только после приёмки.
3. В Settings → Pages выбрать GitHub Actions как источник публикации.
4. Запустить workflow вручную на ветке подготовки.
5. Проверить временный адрес вида `https://<владелец>.github.io/metlyakovaa-portfolio/`.
6. Не добавлять `metlyakovaa.ru` в Custom domain на этом этапе.
7. Не менять DNS.

`noindex,nofollow` и `Disallow: /` должны оставаться включёнными до отдельного подтверждения владельца.
