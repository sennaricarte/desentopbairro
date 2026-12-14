// Routing Middleware (Vercel): responde 410 Gone para URLs de spam herdadas do WordPress antigo.
// Padrões vistos no Search Console (auditoria de 2026-12-14):
// - /<letra><14 dígitos> e qualquer subcaminho (inclui o caminho japonês de
//   "lista de desejos" .../shop/customer/bookmark_guest sob esse prefixo);
// - /shop/* (parasite SEO de e-commerce; o site não tem loja);
// - /feed e /comments/feed (feeds do WordPress legado).
// Sem padrões de query string: os exports do GSC não mostraram spam com "?",
// e parâmetros legítimos (utm_*, gclid) precisam seguir respondendo 200.
// O matcher é restrito: nenhuma página real do site passa por aqui.
export const config = {
  matcher: [
    '/:slug([a-z][0-9]{14})',
    '/:slug([a-z][0-9]{14})/',
    '/:slug([a-z][0-9]{14})/:path*',
    '/shop/:path*',
    '/feed',
    '/feed/',
    '/comments/feed',
    '/comments/feed/',
  ],
};

export default function middleware(): Response {
  return new Response('410 Gone', {
    status: 410,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'X-Robots-Tag': 'noindex',
    },
  });
}
