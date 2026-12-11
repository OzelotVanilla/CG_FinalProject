export default {
  async fetch(request, env) {
    // Only reached when no file in ./public matches (e.g. future WebSocket routes)
    return new Response("Not found", { status: 404 });
  },
};
