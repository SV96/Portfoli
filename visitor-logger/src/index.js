// Records each portfolio visit (IP + basic request info) into Cloudflare D1.
// POST /track         -> called by the portfolio on page load
// GET  /visits?limit= -> view recent visits (needs header: Authorization: Bearer <ADMIN_TOKEN>)

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim());
  return allowed.includes(origin)
    ? {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        Vary: 'Origin',
      }
    : null;
}

const clip = (v, n) => (typeof v === 'string' ? v.slice(0, n) : null);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/track') {
      const cors = corsHeaders(request, env);
      if (!cors) return new Response('Forbidden', { status: 403 });
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });

      let body = {};
      try { body = await request.json(); } catch {}

      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      await env.DB.prepare(
        'INSERT INTO visits (ip, country, city, user_agent, path, referrer) VALUES (?, ?, ?, ?, ?, ?)'
      )
        .bind(
          ip,
          request.cf?.country ?? null,
          request.cf?.city ?? null,
          clip(request.headers.get('User-Agent'), 500),
          clip(body.path, 300),
          clip(body.referrer, 500)
        )
        .run();

      return new Response(null, { status: 204, headers: cors });
    }

    if (url.pathname === '/visits' && request.method === 'GET') {
      const auth = request.headers.get('Authorization');
      if (!env.ADMIN_TOKEN || auth !== `Bearer ${env.ADMIN_TOKEN}`) {
        return new Response('Unauthorized', { status: 401 });
      }
      const limit = Math.min(parseInt(url.searchParams.get('limit') || '100', 10) || 100, 1000);
      const { results } = await env.DB.prepare(
        'SELECT * FROM visits ORDER BY id DESC LIMIT ?'
      ).bind(limit).all();
      return Response.json(results);
    }

    return new Response('Not found', { status: 404 });
  },
};
