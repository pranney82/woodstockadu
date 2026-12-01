/**
 * Runs before every request. Sends www.woodstockadu.com and the production
 * woodstockadu.pages.dev address to https://woodstockadu.com with a permanent
 * redirect, so search engines see one copy of the site instead of three.
 * Preview deploys (<branch>.woodstockadu.pages.dev) are left alone.
 */
const CANONICAL_HOST = "woodstockadu.com";
const REDIRECT_HOSTS = new Set(["www.woodstockadu.com", "woodstockadu.pages.dev"]);

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (REDIRECT_HOSTS.has(url.hostname)) {
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    url.port = "";
    // 301 for page loads; 308 keeps a POST a POST (e.g. a form sent from www).
    const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
    return Response.redirect(url.toString(), status);
  }
  return next();
}
