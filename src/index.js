/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const file = url.searchParams.get("file");

    if (!file) {
      return new Response("Missing file", { status: 400 });
    }

    // allow only .webp files
    if (!file.endsWith(".webp") || file.includes("..")) {
      return new Response("Not allowed", { status: 403 });
    }

    const key = `${file}`;
    const object = await env.BUCKET.get(key);

    if (!object) {
      return new Response(`Not found: ${key}`, { status: 404 });
    }

    return new Response(object.body, {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    });
  }
};
