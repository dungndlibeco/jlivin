import handler from "vinext/server/fetch-handler";

// No domain or production DNS is attached here; preview first.
// Never cache personalised pages, auth responses or administrative endpoints.
export default {
  async fetch(request: Request, env: Record<string, unknown>, ctx: ExecutionContext) {
    const response = await handler.fetch(request, env, ctx);
    const path = new URL(request.url).pathname;
    if (path === "/" || path.startsWith("/auth") || path.startsWith("/admin") || path.startsWith("/api/") || response.headers.has("Set-Cookie")) {
      const headers = new Headers(response.headers);
      headers.set("Cache-Control", "private, no-store");
      return new Response(response.body, {status:response.status, statusText:response.statusText,headers});
    }
    return response;
  }
};
