# API — начальный контракт

Base path: /api/v1

## GET /health
Проверка доступности процесса API. Не раскрывает состояние БД или конфигурацию.

## POST /guest-profiles
Создаёт гостевой профиль. Тело: { "locale": "ru" }. Допустимые локали: ru, en, hy-AM, uk. Возвращает HTTP 201 с публичным UUID, языком и сроком действия. Секретный токен передаётся только в HttpOnly cookie.

## GET /guest-profiles/me
Возвращает минимальные сведения о профиле по cookie. Если токен отсутствует, неизвестен или истёк — HTTP 401.

## Будущие endpoints — не реализованы
- GET/PUT /guest-profiles/me/progress
- GET /programs
- GET /specialists
- POST /specialist-requests
- POST /conversations
- GET/POST /conversations/:id/messages

До реализации коммуникации нужно утвердить роли, согласие, права доступа, модерацию, сроки хранения и протоколы кризисного реагирования.