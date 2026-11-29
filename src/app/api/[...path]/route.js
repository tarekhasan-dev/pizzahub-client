const TARGET = "https://pizzahub-server-afvu.onrender.com";
async function handler(request, { params }) {
  try {
    const { path } = await params;
    const search = new URL(request.url).search;
    const url = `${TARGET}/api/${path.join("/")}${search}`;
    const headers = new Headers();
    const cookie = request.headers.get("cookie");
    const contentType = request.headers.get("content-type");
    const origin = request.headers.get("origin");
    const forwardedFor = request.headers.get("x-forwarded-for");
    if (cookie) headers.set("cookie", cookie);
    if (contentType) headers.set("content-type", contentType);
    if (origin) headers.set("origin", origin);
    if (forwardedFor) headers.set("x-forwarded-for", forwardedFor);
    headers.set("accept", "application/json");
    const hasBody = !["GET", "HEAD"].includes(request.method);
    const response = await fetch(url, {
      method: request.method,
      headers,
      body: hasBody ? await request.arrayBuffer() : undefined,
      redirect: "manual",
      cache: "no-store",
    });
    const bodyText = await response.text();
    const responseHeaders = new Headers();
    const contentTypeOut = response.headers.get("content-type");
    if (contentTypeOut) responseHeaders.set("content-type", contentTypeOut);
    for (const value of response.headers.getSetCookie()) {
      responseHeaders.append("set-cookie", value);
    }
    return new Response(bodyText, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        proxyError: true,
        message: String(error && error.message ? error.message : error),
      }),
      { status: 502, headers: { "content-type": "application/json" } }
    );
  }
}
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
