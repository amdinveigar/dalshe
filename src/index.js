const COOKIE_NAME = "dalshe_guest";
const PROFILE_TTL_DAYS = 180;
const ALLOWED_LOCALES = new Set(["ru", "en", "hy-AM", "uk"]);

function json(data, status = 200, extraHeaders = {}) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      ...extraHeaders
    }
  });
}

function cookieOptions(request, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE_NAME}=; Path=/api/v1; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function setCookie(request, token) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE_NAME}=${token}; Path=/api/v1; HttpOnly; SameSite=Lax; Max-Age=${PROFILE_TTL_DAYS * 86400}${secure}`;
}

function getCookie(request) {
  const cookies = request.headers.get("Cookie") || "";
  const prefix = `${COOKIE_NAME}=`;
  const item = cookies.split(";").map(value => value.trim()).find(value => value.startsWith(prefix));
  return item ? item.slice(prefix.length) : null;
}

async function hashToken(token) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token)
  );
  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

function createToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function originIsValid(request) {
  const origin = request.headers.get("Origin");
  return origin !== null && origin === new URL(request.url).origin;
}

async function readProfile(request, env) {
  const token = getCookie(request);
  if (!token || token.length > 128) return null;

  const tokenHash = await hashToken(token);
  const now = new Date().toISOString();

  const profile = await env.DB.prepare(
    `SELECT id, locale, created_at, expires_at
     FROM guest_profiles
     WHERE token_hash = ? AND expires_at > ?
     LIMIT 1`
  ).bind(tokenHash, now).first();

  if (!profile) return null;

  await env.DB.prepare(
    "UPDATE guest_profiles SET last_seen_at = ? WHERE id = ?"
  ).bind(now, profile.id).run();

  return profile;
}

async function handleCreateProfile(request, env) {
  if (!originIsValid(request)) {
    return json({ error: { code: "INVALID_ORIGIN", message: "Недопустимый источник запроса." } }, 403);
  }

  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ error: { code: "INVALID_CONTENT_TYPE", message: "Ожидается application/json." } }, 415);
  }

  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > 1024) {
    return json({ error: { code: "REQUEST_TOO_LARGE", message: "Слишком большой запрос." } }, 413);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > 1024) {
    return json({ error: { code: "REQUEST_TOO_LARGE", message: "Слишком большой запрос." } }, 413);
  }

  let body;
  try {
    body = rawBody ? JSON.parse(rawBody) : {};
  } catch {
      return json({ error: { code: "INVALID_JSON", message: "Некорректный JSON." } }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: { code: "INVALID_BODY", message: "Ожидается JSON-объект." } }, 400);
  }

  const locale = body.locale === undefined
    ? "ru"
    : (ALLOWED_LOCALES.has(body.locale) ? body.locale : null);

  if (!locale) {
    return json({ error: { code: "INVALID_LOCALE", message: "Недопустимый язык." } }, 400);
  }

  const id = crypto.randomUUID();
  const token = createToken();
  const tokenHash = await hashToken(token);
  const expiresAt = new Date(Date.now() + PROFILE_TTL_DAYS * 86400000).toISOString();

  await env.DB.prepare(
    "INSERT INTO guest_profiles (id, token_hash, locale, expires_at) VALUES (?, ?, ?, ?)"
  ).bind(id, tokenHash, locale, expiresAt).run();

  return json(
    { profile: { id, locale, expiresAt } },
    201,
    { "Set-Cookie": setCookie(request, token) }
  );
}

async function handleGetProfile(request, env) {
  const profile = await readProfile(request, env);

  if (!profile) {
    return json(
      { error: { code: "GUEST_PROFILE_NOT_FOUND", message: "Гостевой профиль не найден или срок его действия истёк." } },
      401,
      { "Set-Cookie": cookieOptions(request, 0) }
    );
  }

  return json({
    profile: {
      id: profile.id,
      locale: profile.locale,
      createdAt: profile.created_at,
      expiresAt: profile.expires_at
    }
  });
}

async function handleDeleteProfile(request, env) {
  if (!originIsValid(request)) {
    return json({ error: { code: "INVALID_ORIGIN", message: "Недопустимый источник запроса." } }, 403);
  }

  const profile = await readProfile(request, env);

  if (!profile) {
    return json(
      { error: { code: "GUEST_PROFILE_NOT_FOUND", message: "Гостевой профиль не найден или срок его действия истёк." } },
      401,
      { "Set-Cookie": cookieOptions(request, 0) }
    );
  }

  await env.DB.prepare(
    "DELETE FROM guest_profiles WHERE id = ?"
  ).bind(profile.id).run();

  return new Response(null, {
    status: 204,
    headers: {
      "Cache-Control": "no-store",
      "Set-Cookie": cookieOptions(request, 0)
    }
  });
}


export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      const routes = {
        "/api/v1/health": ["GET"],
        "/api/v1/guest-profiles": ["POST"],
        "/api/v1/guest-profiles/me": ["GET", "DELETE"]
      };

      const allowedMethods = routes[url.pathname];

      if (allowedMethods && !allowedMethods.includes(request.method)) {
        return json(
          {
            error: {
              code: "METHOD_NOT_ALLOWED",
              message: "Метод запроса не поддерживается."
            }
          },
          405,
          { "Allow": allowedMethods.join(", ") }
        );
      }

      if (url.pathname === "/api/v1/health" && request.method === "GET") {
        return json({ status: "ok" });
      }

      if (url.pathname === "/api/v1/guest-profiles" && request.method === "POST") {
        return await handleCreateProfile(request, env);
      }

      if (url.pathname === "/api/v1/guest-profiles/me" && request.method === "GET") {
        return await handleGetProfile(request, env);
      }

      if (url.pathname === "/api/v1/guest-profiles/me" && request.method === "DELETE") {
        return await handleDeleteProfile(request, env);
      }

      if (url.pathname.startsWith("/api/")) {
        return json(
          { error: { code: "NOT_FOUND", message: "Маршрут не найден." } },
          404
        );
      }

      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error("Worker request failed:", error);
      return json(
        { error: { code: "INTERNAL_ERROR", message: "Внутренняя ошибка сервера." } },
        500
      );
    }
  }
};
