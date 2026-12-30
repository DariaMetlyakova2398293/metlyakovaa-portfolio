# Проверки после публикации

- HTTPS и сертификат на `metlyakovaa.ru`, включая редирект с HTTP.
- Response headers, CSP в Report-Only и отсутствие mixed content.
- Реальные LCP, INP и CLS на холодном визите, повторном визите и ограниченной мобильной сети.
- Network waterfall, размер JS/CSS/изображений, декодирование фото и загрузка видео.
- Индексация после удаления `noindex`, robots.txt, sitemap, canonical и URL Inspection.
- Open Graph через предпросмотр ссылок в согласованных мессенджерах.
- Клавиатура, фокус, reduced motion и VoiceOver/NVDA.
- Физический iPhone в Safari, Android в Chrome и планшет в двух ориентациях.
- Открытие и закрытие каждого кейса, возврат к позиции галереи и контактные кнопки.
- Резервная копия production-сборки и проверка процедуры отката.
