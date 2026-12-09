import { readFile } from "node:fs/promises";
import path from "node:path";
import { blogFallbackStatus, blogSlugFromPath } from "../src/lib/publishedBlogRoute.mjs";

export default async function publicBlogFallback(request, response) {
  response.setHeader("X-Robots-Tag", "noindex, follow");
  response.setHeader("Cache-Control", "no-store");
  if (!["GET", "HEAD"].includes(request.method)) {
    response.setHeader("Allow", "GET, HEAD");
    response.statusCode = 405;
    return response.end();
  }

  const url = new URL(request.url ?? "/", "http://localhost");
  const slug = blogSlugFromPath(url.pathname) ?? request.query?.slug ?? url.searchParams.get("slug");
  let status = await blogFallbackStatus(slug, process.env);
  let html;
  try {
    html = await readFile(path.join(process.cwd(), "dist", status === 404 ? "404.html" : "blog-fallback.html"), "utf8");
  } catch {
    if (status !== 404) status = 503;
    html = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Praavi Blog</title><main><h1>Article unavailable</h1><a href="/blog">Browse published articles</a></main></html>';
  }
  if (status === 503) response.setHeader("Retry-After", "60");
  response.statusCode = status;
  response.setHeader("Content-Type", "text/html; charset=utf-8");
  return response.end(request.method === "HEAD" ? undefined : html);
}
