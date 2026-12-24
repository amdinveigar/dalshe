# Дальше — PWA и серверная основа

Проект разделён на клиентскую и серверную части.

- Корень репозитория — действующий статический PWA на HTML, CSS и JavaScript.
- `backend/` — отдельный API на Node.js, Express и MySQL.
- `database/schema/` — SQL-схема для MySQL.
- `docs/` — архитектура, модель данных, API, безопасность и решения.

## Рекомендуемая схема размещения

1. **Frontend:** Cloudflare Workers Builds с GitHub-интеграцией. Worker `dalshe` раздаёт только содержимое папки `public/`, указанной в `wrangler.jsonc`.
2. **Backend:** отдельный Node.js-хостинг/VPS. Cloudflare Workers не запускает существующий Express/MySQL сервер как обычный Node.js-процесс.
3. **Database:** MySQL на сервере Backend либо отдельный управляемый MySQL. Не открывать порт БД всему интернету.
4. **Domain:** `dalshe.org` в Cloudflare. Сначала проверить сайт на `*.workers.dev`, затем добавить Custom Domain к Worker. API позднее разместить отдельно, например на `api.dalshe.org`.

Для Workers Builds:
- Build command: оставить пустым (сайт — обычные статические файлы).
- Deploy command: оставить `npx wrangler deploy`.
- Preview command: оставить значение по умолчанию; Preview builds можно пока отключить.
- Protect with Cloudflare Access: выключено для публичного сайта.
- Worker name в `wrangler.jsonc` должен совпадать с именем проекта в Cloudflare: `dalshe`.

## Клиентская часть

Текущие файлы сайта находятся в корне:
- `index.html`
- `app.js`
- `styles.css`
- `sw.js`
- `manifest.webmanifest`
- `icons/`

Для Cloudflare Workers используется отдельная папка `public/`, чтобы исходники Backend, SQL-схемы и документация не попали в публичные статические файлы. Корневые файлы оставлены на месте для текущего GitHub Pages и совместимости.

## Серверная часть

Требования: Node.js 20+, MySQL 8+.

1. Перейди в папку `backend`.
2. Установи зависимости: `npm install`.
3. Скопируй `.env.example` в `.env` и укажи параметры MySQL.
4. Выполни `database/schema/001_initial.sql` в MySQL из корня репозитория.
5. Запусти `npm run dev` из папки `backend`.
6. Локальная проверка: `GET http://localhost:3000/api/v1/health`.

Начальные endpoints:
- `POST /api/v1/guest-profiles` — создать гостевой профиль.
- `GET /api/v1/guest-profiles/me` — получить текущий профиль.
- `GET /api/v1/guest-profiles/me/progress` — прочитать прогресс.
- `PUT /api/v1/guest-profiles/me/progress` — сохранить статус этапа.
- `DELETE /api/v1/guest-profiles/me` — удалить профиль.
- `GET /api/v1/health` — проверка API.

При раздельных доменах frontend и API потребуются точные настройки CORS, cookie и CSRF. Предпочтительно разместить API на `api.dalshe.org`, настроить HTTPS и cookie с подходящими атрибутами. Не публикуй API до проверки этих настроек.

## Безопасность и ограничения

Серверный каркас — основа разработки, а не production-ready медицинская платформа. До реального запуска нужны CSRF-защита, безопасное восстановление гостевых сессий, удаление истёкших профилей, резервное копирование с тестом восстановления, тесты авторизации, аудит доступа, политика конфиденциальности и юридическая оценка стран запуска.

Не сохраняй реальные персональные, медицинские или кризисные сведения в тестовой базе. Коммуникация со специалистами, вложения, кризисные обращения и личные кабинеты специалистов пока не реализованы.

Текущий PWA-прототип не является медицинской или экстренной службой.
