'use strict';

function notFound(_req, res) {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Ресурс не найден.' } });
}

function errorHandler(err, _req, res, _next) {
  const status = Number.isInteger(err.status) ? err.status : 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: status >= 500 ? 'Внутренняя ошибка сервера.' : err.message
    }
  });
}
module.exports = { notFound, errorHandler };