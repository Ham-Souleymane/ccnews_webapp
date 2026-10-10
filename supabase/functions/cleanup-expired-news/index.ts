import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (request) => {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey || request.headers.get("authorization") !== `Bearer ${serviceKey}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const supabase = createClient(url, serviceKey);
  const { data: expired, error: queryError } = await supabase
    .from("news_posts")
    .select("id,media_url,media_urls")
    .not("expires_at", "is", null)
    .lte("expires_at", new Date().toISOString());

  if (queryError) return Response.json({ error: queryError.message }, { status: 500 });
  if (!expired?.length) return Response.json({ deleted: 0 });

  const paths = [
    ...new Set(
      expired.flatMap(({ media_url, media_urls }) => {
        const urls = [
          ...new Set(
            [...(media_urls ?? []), media_url].filter((url): url is string => Boolean(url)),
          ),
        ];
        return urls.flatMap((url) => {
          const marker = "/storage/v1/object/public/news-media/";
          const offset = url.indexOf(marker);
          if (offset < 0) return [];
          try {
            return [decodeURIComponent(url.slice(offset + marker.length))];
          } catch {
            return [];
          }
        });
      }),
    ),
  ];

  if (paths.length) {
    const { error } = await supabase.storage.from("news-media").remove(paths);
    if (error) return Response.json({ error: error.message }, { status: 500 });
  }

  const { error: deleteError } = await supabase
    .from("news_posts")
    .delete()
    .in(
      "id",
      expired.map(({ id }) => id),
    );
  if (deleteError) return Response.json({ error: deleteError.message }, { status: 500 });

  return Response.json({ deleted: expired.length });
});
