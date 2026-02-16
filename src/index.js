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
    try {
      const url = new URL(request.url);
      const file = url.searchParams.get("file");

      if (!file) {
        return new Response("Missing file", { status: 400 });
      }

      // allow only specific images
      const allowed = [
        "rose.webp",
        "propose.webp",
        "chocolate.webp",
        "teddy.webp",
        "promise.webp",
        "hug.webp",
        "kiss.webp",
        "valentine.webp"
      ];

      if (!allowed.includes(file)) {
        return new Response("Not allowed", { status: 403 });
      }

      const object = await env.BUCKET.get(file);

      if (!object) {
        return new Response("Not found", { status: 404 });
      }

      return new Response(object.body, {
        headers: {
          "Content-Type": "image/webp",
          "Cache-Control": "private, max-age=86400"
        }
      });

    } catch (err) {
      return new Response(
        "Worker error: " + err.message,
        { status: 500 }
      );
    }
  }
};
