import { resolveSupabaseConfig } from "./supabaseConfig.mjs";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const blogSlugFromPath = pathname => pathname.match(/^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/)?.[1];

// Used only when the request did not match a generated article. This public
// lookup reads the slug of a published record, with the existing anonymous role.
export const blogFallbackStatus = async (slug, env, fetchPage = fetch) => {
  if (typeof slug !== "string" || !slugPattern.test(slug)) return 404;
  try {
    const { url, key } = resolveSupabaseConfig(env);
    const endpoint = new URL(`${url}/rest/v1/blog_posts`);
    endpoint.search = new URLSearchParams({ select: "slug", status: "eq.published", slug: `eq.${slug}`, limit: "1" });
    const response = await fetchPage(endpoint, {
      headers: { apikey: key },
      redirect: "error",
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return 503;
    const rows = await response.json();
    if (!Array.isArray(rows)) return 503;
    if (rows.length === 0) return 404;
    return rows[0]?.slug === slug ? 200 : 503;
  } catch {
    return 503;
  }
};
